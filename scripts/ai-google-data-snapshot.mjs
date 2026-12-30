import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loadLocalEnv } from "./load-env.mjs";

loadLocalEnv();

if (process.env.AI_ALLOW_EXTERNAL_READ !== "1") {
  console.error("외부 읽기 수집은 AI_ALLOW_EXTERNAL_READ=1일 때만 실행됩니다.");
  process.exit(1);
}

const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON || "{}");
const propertyId = process.env.GA4_PROPERTY_ID;
const siteUrl = process.env.SEARCH_CONSOLE_SITE_URL;
const configuredAdsenseAccountId = String(process.env.ADSENSE_ACCOUNT_ID || "").trim().replace(/^accounts\//, "");
const adsenseOAuthClientId = String(process.env.GOOGLE_OAUTH_CLIENT_ID || "").trim();
const adsenseOAuthClientSecret = String(process.env.GOOGLE_OAUTH_CLIENT_SECRET || "").trim();
const adsenseRefreshToken = String(process.env.GOOGLE_ADSENSE_REFRESH_TOKEN || "").trim();
const reportDir = path.join(process.cwd(), ".ai-reports");
const reportPath = path.join(reportDir, `google-data-${new Date().toISOString().slice(0, 10)}.json`);
const GOOGLE_REQUEST_TIMEOUT_MS = 30_000;

function base64Url(value) { return Buffer.from(value).toString("base64url"); }

async function getServiceAccountAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(JSON.stringify({
    iss: credentials.client_email,
    scope: [
      "https://www.googleapis.com/auth/webmasters.readonly",
      "https://www.googleapis.com/auth/analytics.readonly",
    ].join(" "),
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  }));
  const unsigned = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  const assertion = `${unsigned}.${signer.sign(credentials.private_key, "base64url")}`;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    signal: AbortSignal.timeout(GOOGLE_REQUEST_TIMEOUT_MS)
  });
  if (!response.ok) throw new Error(`token HTTP ${response.status}`);
  return (await response.json()).access_token;
}

async function getAdsenseOAuthAccessToken() {
  if (!adsenseOAuthClientId || !adsenseOAuthClientSecret || !adsenseRefreshToken) return null;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: adsenseOAuthClientId,
      client_secret: adsenseOAuthClientSecret,
      refresh_token: adsenseRefreshToken,
      grant_type: "refresh_token"
    }),
    signal: AbortSignal.timeout(GOOGLE_REQUEST_TIMEOUT_MS)
  });
  if (!response.ok) throw new Error(`OAuth token HTTP ${response.status}`);
  const body = await response.json();
  if (!body.access_token) throw new Error("OAuth response missing access_token");
  return body.access_token;
}

async function request(url, token, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { authorization: `Bearer ${token}`, ...(options.headers || {}) },
    signal: AbortSignal.timeout(GOOGLE_REQUEST_TIMEOUT_MS)
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function inspectUrl(siteUrl, inspectionUrl, token) {
  return request("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", token, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ inspectionUrl, siteUrl, languageCode: "ko-KR" })
  });
}

function summarize(rows, keys) {
  return {
    rows: rows.length,
    totals: Object.fromEntries(keys.map((key) => [key, rows.reduce((total, row) => total + Number(row[key] || 0), 0)])),
    top: rows.slice(0, 20)
  };
}

function dateParts(value) {
  const [year, month, day] = value.split("-").map(Number);
  return { year: String(year), month: String(month), day: String(day) };
}

function summarizeAdsenseReport(body) {
  const headers = Array.isArray(body.headers) ? body.headers : [];
  const cells = body.totals?.cells || body.rows?.[0]?.cells || [];
  const totals = Object.fromEntries(headers.map((header, index) => [header.name, cells[index]?.value ?? null]));
  return { headers: headers.map((header) => header.name), totals };
}

async function run() {
  const token = await getServiceAccountAccessToken();
  const startDate = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
  const endDate = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const dateRanges = [{ startDate, endDate }];
  const report = { generatedAt: new Date().toISOString(), dateRange: { startDate, endDate }, privacy: "검색어와 개인 식별 데이터는 수집하지 않음", searchConsole: null, urlInspection: null, ga4: null, adsense: null };

  try {
    const target = new URL(siteUrl);
    const host = target.hostname.replace(/^www\./, "");
    const candidates = new Set([siteUrl, siteUrl.replace(/\/$/, ""), `https://${host}`, `https://${host}/`, `sc-domain:${host}`]);
    const sitesBody = await request("https://www.googleapis.com/webmasters/v3/sites", token);
    const matchedSite = (sitesBody.siteEntry || []).find((site) => candidates.has(site.siteUrl));
    if (!matchedSite) throw new Error("matching Search Console property not found");
    const body = await request(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(matchedSite.siteUrl)}/searchAnalytics/query`, token, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ startDate, endDate, dimensions: ["page"], rowLimit: 1000 })
    });
    const rows = (body.rows || []).map((row) => ({ page: row.keys?.[0] || "", clicks: row.clicks || 0, impressions: row.impressions || 0, ctr: row.ctr || 0, position: row.position || 0 })).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
    report.searchConsole = { status: "PASS", ...summarize(rows, ["clicks", "impressions"]) };

    try {
      const sitemapBody = await request(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(matchedSite.siteUrl)}/sitemaps`, token);
      report.searchConsole.sitemaps = (sitemapBody.sitemap || []).map((sitemap) => ({
        path: sitemap.path,
        isPending: Boolean(sitemap.isPending),
        lastSubmitted: sitemap.lastSubmitted || null,
        lastDownloaded: sitemap.lastDownloaded || null,
        errors: Number(sitemap.errors || 0),
        warnings: Number(sitemap.warnings || 0)
      }));
    } catch (error) {
      report.searchConsole.sitemaps = { status: "FAIL", reason: error.message };
    }

    const inspectionTargets = [
      `${siteUrl.replace(/\/$/, "")}/`,
      `${siteUrl.replace(/\/$/, "")}/saju`,
      `${siteUrl.replace(/\/$/, "")}/calculators/new-year-fortune`,
      `${siteUrl.replace(/\/$/, "")}/calculators/tojeong-bigyeol`,
      `${siteUrl.replace(/\/$/, "")}/calculators/minimum-wage`,
      `${siteUrl.replace(/\/$/, "")}/calculators/severance`,
      `${siteUrl.replace(/\/$/, "")}/calculators/net-salary`,
      `${siteUrl.replace(/\/$/, "")}/calculators/loan-dsr`,
      `${siteUrl.replace(/\/$/, "")}/calculators/loan-interest`,
      `${siteUrl.replace(/\/$/, "")}/calculators/bmi`,
      `${siteUrl.replace(/\/$/, "")}/calculators/lineage-classic-lucky-character`,
      `${siteUrl.replace(/\/$/, "")}/calculators/mbti-compatibility`,
      `${siteUrl.replace(/\/$/, "")}/blog/loan-prepayment-before-refinance`,
      `${siteUrl.replace(/\/$/, "")}/resources/business-template`,
      `${siteUrl.replace(/\/$/, "")}/calculators/revenue-goal-planner`,
      `${siteUrl.replace(/\/$/, "")}/business/widget-demo`,
      `${siteUrl.replace(/\/$/, "")}/calculators/money-value-calculator`,
      `${siteUrl.replace(/\/$/, "")}/calculators/earned-income-tax`,
      `${siteUrl.replace(/\/$/, "")}/calculators/blox-fruits-calculator`,
      `${siteUrl.replace(/\/$/, "")}/calculators/retirement-income-tax`,
      `${siteUrl.replace(/\/$/, "")}/calculators/daily-intake`,
      `${siteUrl.replace(/\/$/, "")}/calculators/absolute-magnitude-calculator`,
      `${siteUrl.replace(/\/$/, "")}/calculators/silver-price-calculator`
    ];
    const inspectionResults = new Array(inspectionTargets.length);
    let nextInspectionIndex = 0;
    async function inspectNextUrl() {
      while (nextInspectionIndex < inspectionTargets.length) {
        const index = nextInspectionIndex++;
        const inspectionUrl = inspectionTargets[index];
        try {
          const inspection = await inspectUrl(matchedSite.siteUrl, inspectionUrl, token);
          const result = inspection.inspectionResult || {};
          const indexStatus = result.indexStatusResult || {};
          inspectionResults[index] = {
            url: inspectionUrl,
            verdict: indexStatus.verdict || null,
            coverageState: indexStatus.coverageState || null,
            robotsTxtState: indexStatus.robotsTxtState || null,
            indexingState: indexStatus.indexingState || null,
            pageFetchState: indexStatus.pageFetchState || null,
            googleCanonical: indexStatus.googleCanonical || null,
            userCanonical: indexStatus.userCanonical || null
          };
        } catch (error) {
          inspectionResults[index] = { url: inspectionUrl, status: "FAIL", reason: error.message };
        }
      }
    }
    const inspectionConcurrency = Math.min(4, inspectionTargets.length);
    await Promise.all(Array.from({ length: inspectionConcurrency }, () => inspectNextUrl()));
    report.urlInspection = { status: "PASS", items: inspectionResults };
  } catch (error) { report.searchConsole = { status: "FAIL", reason: error.message }; }

  try {
    const body = await request(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, token, {
      method: "POST", headers: { "content-type": "application/json" },
      // The KPI report only needs the highest-traffic landing pages. Keeping
      // the cardinality bounded prevents the GA4 Data API from timing out on
      // the full calculator/blog directory.
      body: JSON.stringify({ dateRanges, dimensions: [{ name: "landingPagePlusQueryString" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }, { name: "screenPageViews" }], limit: "200" })
    });
    const rows = (body.rows || []).map((row) => ({ landingPage: row.dimensionValues?.[0]?.value || "", sessions: Number(row.metricValues?.[0]?.value || 0), activeUsers: Number(row.metricValues?.[1]?.value || 0), screenPageViews: Number(row.metricValues?.[2]?.value || 0) })).sort((a, b) => b.sessions - a.sessions || b.screenPageViews - a.screenPageViews);
    let sources = null;
    let channels = null;
    let channelLandings = null;
    try {
      const sourceBody = await request(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, token, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ dateRanges, dimensions: [{ name: "sessionSourceMedium" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }], limit: "100" })
      });
      sources = (sourceBody.rows || []).map((row) => ({ sourceMedium: row.dimensionValues?.[0]?.value || "", sessions: Number(row.metricValues?.[0]?.value || 0), activeUsers: Number(row.metricValues?.[1]?.value || 0) })).sort((a, b) => b.sessions - a.sessions);

      const channelBody = await request(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, token, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ dateRanges, dimensions: [{ name: "sessionDefaultChannelGroup" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }], limit: "50" })
      });
      channels = (channelBody.rows || []).map((row) => ({ channel: row.dimensionValues?.[0]?.value || "", sessions: Number(row.metricValues?.[0]?.value || 0), activeUsers: Number(row.metricValues?.[1]?.value || 0) })).sort((a, b) => b.sessions - a.sessions);

      const landingChannelBody = await request(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, token, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ dateRanges, dimensions: [{ name: "sessionDefaultChannelGroup" }, { name: "landingPagePlusQueryString" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }], limit: "200" })
      });
      channelLandings = (landingChannelBody.rows || []).map((row) => ({ channel: row.dimensionValues?.[0]?.value || "", landingPage: row.dimensionValues?.[1]?.value || "", sessions: Number(row.metricValues?.[0]?.value || 0), activeUsers: Number(row.metricValues?.[1]?.value || 0) })).sort((a, b) => b.sessions - a.sessions);
    } catch (error) {
      sources = { status: "FAIL", reason: error.message };
      channels = { status: "FAIL", reason: error.message };
      channelLandings = { status: "FAIL", reason: error.message };
    }
    const trackedEventNames = [
      "calculator_view",
      "calculator_start",
      "calculator_result_view",
      "calculator_complete",
      "share_prompt_click",
      "calculator_next_action_click",
      "related_calculator_click",
      "share_click",
      "template_sample_click",
      "template_preview_start",
      "template_preview_complete",
      "template_download",
      "template_lead_click",
      "widget_demo_click",
      "widget_demo_start",
      "widget_demo_lead_click",
      "business_widget_cta_click",
      "business_lead_click",
      "business_lead_submit",
      "business_hub_click",
      "toolbox_hub_click",
      "toolbox_tool_view",
      "revenue_goal_planner_click",
      "ad_slot_view"
    ];
    let events = null;
    let eventPages = null;
    try {
      const eventBody = await request(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, token, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ dateRanges, dimensions: [{ name: "eventName" }], metrics: [{ name: "eventCount" }], dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: trackedEventNames } } }, limit: "100" })
      });
      events = (eventBody.rows || []).map((row) => ({ eventName: row.dimensionValues?.[0]?.value || "", eventCount: Number(row.metricValues?.[0]?.value || 0) })).sort((a, b) => b.eventCount - a.eventCount);

      const eventPageBody = await request(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, token, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ dateRanges, dimensions: [{ name: "eventName" }, { name: "pagePath" }], metrics: [{ name: "eventCount" }], dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: trackedEventNames } } }, limit: "300" })
      });
      eventPages = (eventPageBody.rows || []).map((row) => ({ eventName: row.dimensionValues?.[0]?.value || "", pagePath: row.dimensionValues?.[1]?.value || "", eventCount: Number(row.metricValues?.[0]?.value || 0) })).sort((a, b) => b.eventCount - a.eventCount);
    } catch (error) {
      events = { status: "FAIL", reason: error.message };
      eventPages = { status: "FAIL", reason: error.message };
    }
    report.ga4 = { status: "PASS", ...summarize(rows, ["sessions", "activeUsers", "screenPageViews"]), sources, channels, channelLandings, events, eventPages };
  } catch (error) { report.ga4 = { status: "FAIL", reason: error.message }; }

  try {
    const adsenseToken = await getAdsenseOAuthAccessToken();
    if (!adsenseToken) {
      report.adsense = {
        status: "REVIEW",
        accounts: null,
        auth: "OAUTH_REQUIRED",
        report: { status: "REVIEW_REQUIRED", reason: "AdSense requires OAuth user authorization; OAuth refresh token is not configured" }
      };
    } else {
    const body = await request("https://adsense.googleapis.com/v2/accounts?pageSize=10", adsenseToken);
    const accounts = Array.isArray(body.accounts) ? body.accounts : [];
    const configuredAccountName = configuredAdsenseAccountId ? `accounts/${configuredAdsenseAccountId}` : null;
    const listedAccountNames = accounts.map((account) => account.name).filter(Boolean);
    const accountName = configuredAdsenseAccountId
      ? configuredAccountName
      : accounts[0]?.name;
    if (!accountName) {
      report.adsense = {
        status: "PASS",
        accounts: accounts.length,
        configuredAccountId: configuredAdsenseAccountId || null,
        listedAccountNames,
        report: { status: "REVIEW_REQUIRED", reason: "AdSense account list is empty" }
      };
    } else {
      const start = dateParts(startDate);
      const end = dateParts(endDate);
      const query = new URLSearchParams();
      ["PAGE_VIEWS", "IMPRESSIONS", "CLICKS", "ESTIMATED_EARNINGS", "PAGE_VIEWS_RPM"].forEach((metric) => query.append("metrics", metric));
      query.set("dateRange", "CUSTOM");
      query.set("startDate.year", start.year);
      query.set("startDate.month", start.month);
      query.set("startDate.day", start.day);
      query.set("endDate.year", end.year);
      query.set("endDate.month", end.month);
      query.set("endDate.day", end.day);
      query.set("currencyCode", "KRW");
      try {
        const reportBody = await request(`https://adsense.googleapis.com/v2/${encodeURIComponent(accountName)}/reports:generate?${query.toString()}`, adsenseToken);
        report.adsense = {
          status: "PASS",
          accounts: accounts.length,
          configuredAccountId: configuredAdsenseAccountId || null,
          listedAccountNames,
          configuredAccountListed: configuredAccountName ? listedAccountNames.includes(configuredAccountName) : null,
          report: { status: "PASS", currencyCode: "KRW", ...summarizeAdsenseReport(reportBody) }
        };
      } catch (error) {
        report.adsense = {
          status: "PASS",
          accounts: accounts.length,
          configuredAccountId: configuredAdsenseAccountId || null,
          listedAccountNames,
          configuredAccountListed: configuredAccountName ? listedAccountNames.includes(configuredAccountName) : null,
          report: { status: "REVIEW_REQUIRED", reason: error.message }
        };
      }
    }
    }
  } catch (error) { report.adsense = { status: "FAIL", reason: error.message }; }

  fs.mkdirSync(reportDir, { recursive: true });
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`Google 집계 데이터 스냅샷 생성: ${path.relative(process.cwd(), reportPath)}`);
  console.log(`Search Console: ${report.searchConsole.status}, GA4: ${report.ga4.status}, AdSense: ${report.adsense.status}`);
}

run().catch((error) => { console.error(`실행 실패: ${error.message}`); process.exitCode = 1; });
