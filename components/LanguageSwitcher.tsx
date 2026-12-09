"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { localeLabels, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

function localizedHref(pathname: string, locale: Locale) {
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

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname() || "/";
  const router = useRouter();

  function handleChange(nextLocale: typeof locale) {
    setLocale(nextLocale);
    const href = localizedHref(pathname, nextLocale);
    if (href !== pathname) router.push(href);
  }

  return (
    <label className={`inline-flex items-center gap-2 ${className}`}>
      <span className="sr-only">{t("language.label")}</span>
      <select
        value={locale}
        aria-label={t("language.label")}
        onChange={(event) => handleChange(event.target.value as typeof locale)}
        className="h-10 rounded-full border border-white/15 bg-white px-3 text-xs font-extrabold text-ink shadow-[0_6px_18px_rgba(255,255,255,0.1)] outline-none transition focus:border-brand"
      >
        {SUPPORTED_LOCALES.map((item) => (
          <option key={item} value={item}>
            {localeLabels[item].short} · {localeLabels[item].native}
          </option>
        ))}
      </select>
    </label>
  );
}
