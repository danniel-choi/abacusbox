import { error, json, requireAdmin } from "../../_lib/http.js";

const LEGACY_PROBE_URL = "https://calc.soobin.kr/calculators/net-salary?utm_source=legacy-check";
const EXPECTED_LEGACY_LOCATION = "https://www.abacusbox.com/calculators/net-salary?utm_source=legacy-check";

async function checkLegacyRedirect() {
  try {
    const response = await fetch(LEGACY_PROBE_URL, {
      redirect: "manual",
      signal: AbortSignal.timeout(5000)
    });
    const location = response.headers.get("location") || "";
    const ready = response.status === 301 && location === EXPECTED_LEGACY_LOCATION;
    return {
      ready,
      status: ready ? "connected" : "misconfigured"
    };
  } catch {
    return {
      ready: false,
      status: "unreachable"
    };
  }
}

export async function onRequestGet(context) {
  if (!(await requireAdmin(context.request, context.env))) {
    return error("Unauthorized", 401);
  }

  const hasServiceAccount = Boolean(String(context.env.GOOGLE_SERVICE_ACCOUNT_JSON || "").trim());
  const hasSearchConsoleProperty = Boolean(String(context.env.SEARCH_CONSOLE_SITE_URL || "").trim());
  const hasGa4Property = Boolean(String(context.env.GA4_PROPERTY_ID || "").trim());
  const hasAdsenseAccount = Boolean(String(context.env.ADSENSE_ACCOUNT_ID || "").trim());
  const hasAdsenseOAuth = Boolean(
    String(context.env.GOOGLE_OAUTH_CLIENT_ID || "").trim()
      && String(context.env.GOOGLE_OAUTH_CLIENT_SECRET || "").trim()
      && String(context.env.GOOGLE_ADSENSE_REFRESH_TOKEN || "").trim()
  );
  const adsenseOAuthFields = [
    ["GOOGLE_OAUTH_CLIENT_ID", context.env.GOOGLE_OAUTH_CLIENT_ID],
    ["GOOGLE_OAUTH_CLIENT_SECRET", context.env.GOOGLE_OAUTH_CLIENT_SECRET],
    ["GOOGLE_ADSENSE_REFRESH_TOKEN", context.env.GOOGLE_ADSENSE_REFRESH_TOKEN]
  ];

  const legacyRedirect = await checkLegacyRedirect();

  return json({
    google: {
      serviceAccount: hasServiceAccount,
      searchConsole: hasServiceAccount && hasSearchConsoleProperty,
      ga4: hasServiceAccount && hasGa4Property,
      adsenseRevenue: hasAdsenseAccount && hasAdsenseOAuth
    },
    adsense: {
      missingOAuthFields: adsenseOAuthFields.filter(([, value]) => !String(value || "").trim()).map(([name]) => name)
    },
    migration: {
      legacyRedirect
    }
  }, {
    headers: { "cache-control": "no-store, max-age=0" }
  });
}
