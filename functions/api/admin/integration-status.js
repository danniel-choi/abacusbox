import { error, json, requireAdmin } from "../../_lib/http.js";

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

  return json({
    google: {
      serviceAccount: hasServiceAccount,
      searchConsole: hasServiceAccount && hasSearchConsoleProperty,
      ga4: hasServiceAccount && hasGa4Property,
      adsenseRevenue: hasAdsenseAccount && hasAdsenseOAuth
    }
  }, {
    headers: { "cache-control": "no-store, max-age=0" }
  });
}
