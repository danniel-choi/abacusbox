import type { Locale } from "./i18n";

export function localizedHref(pathname: string, locale: Locale) {
  const path = pathname || "/";
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "en" || parts[0] === "ja") parts.shift();
  const basePath = `/${parts.join("/")}`.replace(/\/$/, "") || "/";

  // Only route families with server-rendered language variants keep their path.
  // Other pages fall back to the localized home page instead of creating a
  // client-only URL that search engines cannot index as a language variant.
  const supportsLocalizedPath = basePath === "/" || basePath === "/calculators" || basePath.startsWith("/calculators/") || basePath === "/toolbox" || basePath.startsWith("/toolbox/");
  const targetPath = supportsLocalizedPath ? basePath : "/";
  if (locale === "ko") return targetPath;
  return `/${locale}${targetPath === "/" ? "" : targetPath}`;
}
