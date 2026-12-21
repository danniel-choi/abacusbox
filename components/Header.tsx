"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { Logo } from "@/components/Logo";
import { HomeFormulaCalculator } from "@/components/HomeFormulaCalculator";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { calculators } from "@/lib/calculators";
import { getLocalizedGroupMeta, getCalculatorGroup, getCalculatorIcon } from "@/lib/calculator-directory";
import { localizedHref } from "@/lib/localized-href";
import { getLocalizedCalculatorPresentation } from "@/lib/calculator-i18n";
import type { TranslationKey } from "@/lib/i18n";

const navItems: { href: string; labelKey: TranslationKey }[] = [
  { href: "/calculators", labelKey: "nav.calculators" },
  { href: "/tax", labelKey: "nav.tax" },
  { href: "/real-estate", labelKey: "nav.realEstate" },
  { href: "/stock", labelKey: "nav.stock" },
  { href: "/health", labelKey: "nav.health" },
  { href: "/game", labelKey: "nav.game" },
  { href: "/saju", labelKey: "nav.saju" },
  { href: "/toolbox", labelKey: "nav.toolbox" },
  { href: "/blog", labelKey: "nav.blog" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { locale, t } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open]);

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-line/80 bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl">
        <div className="site-header-inner mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-3.5">
          <Logo />

          <CalculatorHeaderSearch className="hidden min-w-[240px] max-w-sm flex-1 lg:block" />

          <nav className="site-nav hidden items-center gap-1 rounded-2xl border border-line bg-paper/70 p-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href === "/calculators" || item.href === "/toolbox" ? localizedHref(item.href, locale) : item.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-extrabold transition ${pathname === item.href || pathname.startsWith(`${item.href}/`) ? "bg-ink text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-ink"}`}
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>

          <LanguageSwitcher className="hidden shrink-0 xl:inline-flex" />

          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <HomeFormulaCalculator trigger="mobile" />
            <button
              type="button"
              aria-label={t("menu.open")}
              aria-expanded={open}
              aria-controls="mobile-menu-drawer"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-ink text-white shadow-sm transition hover:bg-brand"
            >
              <span className="sr-only">{t("menu.open")}</span>
              <span aria-hidden="true" className="relative block h-5 w-6">
                <span className="absolute left-0 top-0 block h-[2px] w-full rounded-full bg-current" />
                <span className="absolute left-0 top-[8px] block h-[2px] w-full rounded-full bg-current" />
                <span className="absolute left-0 top-[16px] block h-[2px] w-full rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu-drawer"
        className={`site-mobile-menu fixed inset-0 z-[100] bg-ink md:hidden ${open ? "block" : "hidden"}`}
      >
        <aside className="fixed inset-0 h-dvh w-full overflow-y-auto bg-[#040713]">
          <div className="mx-auto flex min-h-dvh max-w-6xl flex-col gap-8 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
            <div className="flex items-center justify-between">
              <Logo inverted />

              <button
                type="button"
                aria-label={t("menu.close")}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-brand/40 bg-white px-0 py-0 text-sm font-extrabold text-ink shadow-[0_10px_24px_rgba(255,255,255,0.14)]"
              >
                <span aria-hidden="true" className="relative block h-5 w-6">
                  <span className="absolute left-0 top-2 block h-[2px] w-full rotate-45 rounded-full bg-current" />
                  <span className="absolute left-0 top-2 block h-[2px] w-full -rotate-45 rounded-full bg-current" />
                </span>
              </button>
            </div>

            <nav className="grid gap-3 pb-8">
              <CalculatorHeaderSearch
                autoFocus
                onSearch={() => setOpen(false)}
                className="mb-2"
              />
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href === "/calculators" || item.href === "/toolbox" ? localizedHref(item.href, locale) : item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-white/12 bg-white px-5 py-4 text-lg font-extrabold leading-tight text-ink shadow-[0_12px_28px_rgba(255,255,255,0.12)] transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  {t(item.labelKey)}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </>
  );
}

function CalculatorHeaderSearch({
  className = "",
  autoFocus = false,
  onSearch
}: {
  className?: string;
  autoFocus?: boolean;
  onSearch?: () => void;
}) {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const trimmed = query.trim();
  const suggestions = useMemo(() => {
    const needle = trimmed.toLowerCase();
    if (!needle) return calculators.slice(0, 5);

    return calculators
      .map((calculator) => {
        const copy = getLocalizedCalculatorPresentation(calculator, locale);
        const haystack = [
          copy.title, copy.category, copy.description, copy.audience, copy.badge,
          calculator.title,
          calculator.description,
          calculator.audience,
          calculator.category,
          calculator.badge,
          ...calculator.keywords
        ]
          .join(" ")
          .toLowerCase();
        const titleMatch = [calculator.title, copy.title].some((title) => title.toLowerCase().includes(needle)) ? 3 : 0;
        const keywordMatch = calculator.keywords.some((keyword) => keyword.toLowerCase().includes(needle)) ? 2 : 0;
        const bodyMatch = haystack.includes(needle) ? 1 : 0;
        return { calculator, title: copy.title, score: titleMatch + keywordMatch + bodyMatch };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, locale))
      .slice(0, 6)
      .map((item) => item.calculator);
  }, [trimmed, locale]);

  const submitSearch = () => {
    if (!trimmed) {
      router.push(localizedHref("/calculators", locale));
    } else {
      router.push(`${localizedHref("/calculators", locale)}?q=${encodeURIComponent(trimmed)}`);
    }
    setFocused(false);
    onSearch?.();
  };

  return (
    <div
      className={`relative ${className}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch();
        }}
        className="flex h-11 items-center gap-2 rounded-2xl border border-white/12 bg-white px-3 shadow-[0_8px_24px_rgba(255,255,255,0.1)]"
      >
        <span aria-hidden="true" className="text-sm font-extrabold text-brand">
          {t("search.label")}
        </span>
        <input
          aria-label={t("directory.searchLabel")}
          autoFocus={autoFocus}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={t("search.placeholder")}
          className="min-w-0 flex-1 bg-transparent text-sm font-bold text-ink outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          className="shrink-0 rounded-xl bg-ink px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-brand"
        >
          {t("search.submit")}
        </button>
      </form>

      {focused && suggestions.length > 0 && (
        <div
          className="absolute left-0 right-0 top-12 z-[120] overflow-hidden rounded-2xl border border-line bg-white shadow-float"
          onMouseDown={(event) => event.preventDefault()}
        >
          {suggestions.map((calculator) => {
            const groupMeta = getLocalizedGroupMeta(locale, getCalculatorGroup(calculator.slug));
            const copy = getLocalizedCalculatorPresentation(calculator, locale);
            return (
              <Link
                key={calculator.slug}
                href={localizedHref(`/calculators/${calculator.slug}`, locale)}
                onClick={() => {
                  setFocused(false);
                  onSearch?.();
                }}
                className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper"
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm ${groupMeta.softClass} ${groupMeta.accentClass}`}>
                  {getCalculatorIcon(calculator.slug)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-extrabold text-ink">{copy.title}</span>
                  <span className="mt-0.5 block truncate text-xs font-semibold text-slate-500">{groupMeta.label} · {copy.category}</span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
