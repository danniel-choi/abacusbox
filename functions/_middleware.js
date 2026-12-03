import { hasValidAdminSession } from "./_lib/http.js";

const PROTECTED_PREFIXES = ["/admin/moderation"];

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  // Keep one canonical host so Google does not split signals between the
  // legacy host, apex domain, and the www domain. Preserve the path and query
  // string so old calculator URLs can transfer their signals when the legacy
  // DNS record is pointed at this Pages project again.
  if (url.hostname === "calc.soobin.kr" || url.hostname === "abacusbox.com") {
    url.hostname = "www.abacusbox.com";
    return Response.redirect(url.toString(), 301);
  }

  if (!PROTECTED_PREFIXES.some((prefix) => url.pathname === prefix || url.pathname.startsWith(`${prefix}/`))) {
    return next();
  }

  if (await hasValidAdminSession(request, env)) {
    return next();
  }

  const loginUrl = new URL("/admin", url.origin);
  loginUrl.searchParams.set("next", url.pathname + url.search);
  return Response.redirect(loginUrl.toString(), 302);
}
