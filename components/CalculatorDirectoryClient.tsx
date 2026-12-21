"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { calculators, type CalculatorCategory, type CalculatorConfig } from "@/lib/calculators";
import {
  CALCULATOR_GROUP_META,
  calculatorCategories,
  readDirectoryFilters,
  getCalculatorGroup,
  getCalculatorIcon,
  getCalculatorsByGroup,
  getFeaturedCalculators,
  getRecentCalculators,
  getLocalizedGroupMeta,
  type CalculatorGroup
} from "@/lib/calculator-directory";
import { formatCalculatorCount, formatDirectoryResultTitle, type TranslationKey } from "@/lib/i18n";
import { localizedHref } from "@/lib/localized-href";
import { getLocalizedCategory, getLocalizedCalculatorPresentation } from "@/lib/calculator-i18n";

type Props = {
  initialCategory?: "전체" | CalculatorCategory;
  initialGroup?: CalculatorGroup | "all";
  compact?: boolean;
};

export function CalculatorDirectoryClient(props: Props) {
  return (
    <Suspense fallback={<CalculatorDirectoryForm {...props} />}>
      <DirectoryFromUrl {...props} />
    </Suspense>
  );
}

function DirectoryFromUrl(props: Props) {
  const params = useSearchParams();
  const filters = readDirectoryFilters(params, props.initialCategory, props.initialGroup);
  return <CalculatorDirectoryForm {...props} {...filters} />;
}

function CalculatorDirectoryForm({
  initialCategory = "전체",
  initialGroup = "all",
  initialQuery = "",
  initialSort = "recommended",
  compact = false
}: Props & { initialQuery?: string; initialSort?: "recommended" | "name" | "group" }) {
  const { locale, t } = useLanguage();
  const searchInput = useRef<HTMLInputElement>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [previousQuery, setPreviousQuery] = useState(initialQuery);
  if (initialQuery !== previousQuery) {
    setPreviousQuery(initialQuery);
    setQuery(initialQuery);
  }
  const group = initialGroup;
  const category = initialCategory;
  const sort = initialSort;

  function updateFilters(values: Record<string, string>) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== window.location.href) {
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  function setCategory(value: CalculatorCategory | "전체") {
    updateFilters({ category: value === "전체" ? "" : value });
  }

  function setGroup(value: CalculatorGroup | "all") {
    updateFilters({ group: value === "all" ? "" : value });
  }

  function setSort(value: "recommended" | "name" | "group") {
    updateFilters({ sort: value === "recommended" ? "" : value });
  }

  function resetFilters() {
    setQuery("");
    updateFilters({ q: "", group: "", category: "", sort: "" });
  }

  useEffect(() => {
    if (!mobileFilterOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileFilterOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previous;
    };
  }, [mobileFilterOpen]);

  const featured = useMemo(() => getFeaturedCalculators(), []);
  const recent = useMemo(() => getRecentCalculators(), []);
  const filtered = useMemo(() => {
    let list = calculators.slice();

    if (category !== "전체") {
      list = list.filter((item) => item.category === category);
    }

    if (group !== "all") {
      list = list.filter((item) => getCalculatorGroup(item.slug) === group);
    }

    const needle = query.trim().toLowerCase();
    if (needle) {
      list = list.filter((calculator) => {
        const copy = getLocalizedCalculatorPresentation(calculator, locale);
        return [calculator.title, calculator.description, calculator.audience, calculator.badge,
          calculator.category, copy.title, copy.description, copy.audience, copy.badge,
          copy.category, ...calculator.keywords].join(" ").toLowerCase().includes(needle);
      });
    }

    if (sort === "name") {
      list = list.slice().sort((a, b) =>
        getLocalizedCalculatorPresentation(a, locale).title.localeCompare(getLocalizedCalculatorPresentation(b, locale).title, locale)
      );
    } else if (sort === "group") {
      list = list
        .slice()
        .sort((a, b) =>
          `${getLocalizedGroupMeta(locale, getCalculatorGroup(a.slug)).label} ${getLocalizedCalculatorPresentation(a, locale).title}`.localeCompare(
            `${getLocalizedGroupMeta(locale, getCalculatorGroup(b.slug)).label} ${getLocalizedCalculatorPresentation(b, locale).title}`,
            locale
          )
        );
    }

    return list;
  }, [category, group, locale, query, sort]);

  const visible = compact ? filtered.slice(0, 9) : filtered;

  return (
    <section className="calculator-directory-panel rounded-[28px] border border-line bg-white p-6 shadow-panel md:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-extrabold text-brand">{t("directory.eyebrow")}</p>
          <h2 className="mt-2 text-2xl font-extrabold text-ink md:text-3xl">
            {compact ? t("directory.compactTitle") : t("directory.title")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-slate-600">
            {t("directory.description")}
          </p>
        </div>
        {compact && (
          <Link href={localizedHref("/calculators", locale)} className="text-sm font-extrabold text-brand">
            {t("directory.viewAll")}
          </Link>
        )}
      </div>

      <div className="mt-6 grid gap-3 xl:grid-cols-[1.2fr_repeat(3,minmax(0,0.65fr))]">
        <input
          ref={searchInput}
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            updateFilters({ q: event.target.value });
          }}
          aria-label={t("directory.searchLabel")}
          placeholder={t("directory.searchPlaceholder")}
          className="h-12 rounded-2xl border border-line bg-paper px-4 font-bold text-ink outline-none transition focus:border-brand focus:bg-white"
        />
        <div className="md:hidden">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setMobileFilterOpen(true)}
            className="flex h-12 w-full items-center justify-between rounded-2xl border border-line bg-paper px-4 font-bold text-ink transition hover:border-brand hover:bg-white"
          >
            <span>{t("directory.openFilter")}</span>
            <span className="text-sm text-slate-500">
              {[category !== "전체" ? getLocalizedCategory(category, locale) : null, group !== "all" ? getLocalizedGroupMeta(locale, group).label : null, sort !== "recommended" ? t("directory.sort") : null]
                .filter(Boolean)
                .length || t("directory.default")}
            </span>
          </button>
        </div>
        <div className="hidden md:contents">
          <FilterControls
            category={category}
            group={group}
            sort={sort}
            setCategory={setCategory}
            setGroup={setGroup}
            setSort={setSort}
            locale={locale}
            t={t}
          />
        </div>
      </div>

      <div className="mt-5 hidden flex-wrap gap-2 md:flex">
        <FilterButton active={group === "all"} label={t("directory.all")} onClick={() => setGroup("all")} />
        {Object.entries(CALCULATOR_GROUP_META).map(([key]) => (
          <FilterButton
            key={key}
            active={group === key}
            label={getLocalizedGroupMeta(locale, key as CalculatorGroup).label}
            onClick={() => setGroup(key as CalculatorGroup)}
          />
        ))}
      </div>

      {!compact && (
        <div className="mt-6 hidden gap-3 lg:grid-cols-3 xl:grid">
          {Object.entries(CALCULATOR_GROUP_META).map(([key]) => {
            const groupItems = getCalculatorsByGroup(key as CalculatorGroup);
            return (
              <button
                key={key}
                type="button"
              onClick={() => setGroup(key as CalculatorGroup)}
              className="rounded-[22px] border border-line bg-paper p-5 text-left transition hover:border-brand hover:bg-white"
            >
                <p className="text-sm font-extrabold text-brand">{getLocalizedGroupMeta(locale, key as CalculatorGroup).label}</p>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{getLocalizedGroupMeta(locale, key as CalculatorGroup).description}</p>
                <p className="mt-4 text-lg font-extrabold text-ink">{formatCalculatorCount(locale, groupItems.length)}</p>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 aria-live="polite" aria-atomic="true" className="text-xl font-extrabold text-ink">
            {formatDirectoryResultTitle(locale, filtered.length, Boolean(query.trim() || category !== "전체" || group !== "all"))}
          </h3>
          {!compact && filtered.length > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-extrabold text-slate-500 transition hover:text-brand"
            >
              {t("directory.reset")}
            </button>
          )}
        </div>

        {!compact && !query.trim() && category === "전체" && group === "all" && (
          <div className="mb-8 grid gap-6 xl:grid-cols-2">
            <DirectoryHighlight title={t("directory.featured")} items={featured} />
            <DirectoryHighlight title={t("directory.recent")} items={recent} />
          </div>
        )}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-line bg-paper p-5">
            <p className="text-sm leading-6 text-slate-700">{t("directory.emptyHint")}</p>
            <button
              type="button"
              onClick={() => {
                resetFilters();
                searchInput.current?.focus();
              }}
              className="mt-3 min-h-11 rounded-xl bg-ink px-4 font-bold text-white"
            >
              {t("directory.clearSearch")}
            </button>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((calculator) => (
            <CalculatorCard key={calculator.slug} calculator={calculator} />
          ))}
        </div>

        {compact && filtered.length > visible.length && (
          <div className="mt-5">
            <Link
              href={localizedHref("/calculators", locale)}
              className="inline-flex rounded-full border border-brand px-5 py-3 text-sm font-extrabold text-brand transition hover:bg-brand hover:text-white"
            >
              {t("directory.more")}
            </Link>
          </div>
        )}
      </div>

      <MobileFilterSheet
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        category={category}
        group={group}
        sort={sort}
        setCategory={setCategory}
        setGroup={setGroup}
        setSort={setSort}
        locale={locale}
        t={t}
        onReset={resetFilters}
      />
    </section>
  );
}

function FilterControls({
  category,
  group,
  sort,
  setCategory,
  setGroup,
  setSort,
  locale,
  t
}: {
  category: "전체" | CalculatorCategory;
  group: CalculatorGroup | "all";
  sort: "recommended" | "name" | "group";
  setCategory: (value: "전체" | CalculatorCategory) => void;
  setGroup: (value: CalculatorGroup | "all") => void;
  setSort: (value: "recommended" | "name" | "group") => void;
  locale: import("@/lib/i18n").Locale;
  t: (key: TranslationKey) => string;
}) {
  return (
    <>
      <select
        aria-label={t("directory.allCategory")}
        value={category}
        onChange={(event) => setCategory(event.target.value as "전체" | CalculatorCategory)}
        className="h-12 rounded-2xl border border-line bg-paper px-4 font-bold text-ink outline-none transition focus:border-brand focus:bg-white"
      >
        <option value="전체">{t("directory.allCategory")}</option>
        {calculatorCategories.map((item) => (
          <option key={item} value={item}>
            {getLocalizedCategory(item, locale)}
          </option>
        ))}
      </select>
      <select
        aria-label={t("directory.allGroup")}
        value={group}
        onChange={(event) => setGroup(event.target.value as CalculatorGroup | "all")}
        className="h-12 rounded-2xl border border-line bg-paper px-4 font-bold text-ink outline-none transition focus:border-brand focus:bg-white"
      >
        <option value="all">{t("directory.allGroup")}</option>
        {Object.entries(CALCULATOR_GROUP_META).map(([key]) => (
          <option key={key} value={key}>
            {getLocalizedGroupMeta(locale, key as CalculatorGroup).label}
          </option>
        ))}
      </select>
      <select
        aria-label={t("directory.sort")}
        value={sort}
        onChange={(event) => setSort(event.target.value as "recommended" | "name" | "group")}
        className="h-12 rounded-2xl border border-line bg-paper px-4 font-bold text-ink outline-none transition focus:border-brand focus:bg-white"
      >
        <option value="recommended">{t("directory.recommended")}</option>
        <option value="name">{t("directory.name")}</option>
        <option value="group">{t("directory.group")}</option>
      </select>
    </>
  );
}

function MobileFilterSheet({
  open,
  onClose,
  category,
  group,
  sort,
  setCategory,
  setGroup,
  setSort,
  locale,
  onReset,
  t
}: {
  open: boolean;
  onClose: () => void;
  category: "전체" | CalculatorCategory;
  group: CalculatorGroup | "all";
  sort: "recommended" | "name" | "group";
  setCategory: (value: "전체" | CalculatorCategory) => void;
  setGroup: (value: CalculatorGroup | "all") => void;
  setSort: (value: "recommended" | "name" | "group") => void;
  locale: import("@/lib/i18n").Locale;
  onReset: () => void;
  t: (key: TranslationKey) => string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/40 backdrop:backdrop-blur-sm"
    >
      <div className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-[28px] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl">
        <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-slate-200" />
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 id={titleId} className="text-lg font-extrabold text-ink">{t("directory.filter")}</h3>
            <p className="mt-1 text-xs font-semibold text-slate-500">{t("directory.filterDescription")}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-line px-4 py-2 text-sm font-extrabold text-slate-600"
          >
            {t("directory.close")}
          </button>
        </div>

        <div className="mt-5 grid gap-3">
          <FilterControls
            category={category}
            group={group}
            sort={sort}
            setCategory={setCategory}
            setGroup={setGroup}
            setSort={setSort}
            locale={locale}
            t={t}
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <FilterButton active={group === "all"} label={t("directory.all")} onClick={() => setGroup("all")} />
          {Object.entries(CALCULATOR_GROUP_META).map(([key]) => (
            <FilterButton
              key={key}
              active={group === key}
            label={getLocalizedGroupMeta(locale, key as CalculatorGroup).label}
              onClick={() => setGroup(key as CalculatorGroup)}
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onReset();
            }}
            className="h-12 rounded-2xl border border-line bg-paper text-sm font-extrabold text-slate-700"
          >
            {t("directory.clear")}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-12 rounded-2xl bg-ink text-sm font-extrabold text-white"
          >
            {t("directory.apply")}
          </button>
        </div>
      </div>
    </dialog>
  );
}

function FilterButton({
  active,
  label,
  onClick
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
        active ? "bg-ink text-white" : "border border-line bg-white text-slate-600 hover:border-brand hover:text-brand"
      }`}
    >
      {label}
    </button>
  );
}

function CalculatorCard({ calculator }: { calculator: CalculatorConfig }) {
  const { locale, t } = useLanguage();
  const groupMeta = getLocalizedGroupMeta(locale, getCalculatorGroup(calculator.slug));
  const presentation = getLocalizedCalculatorPresentation(calculator, locale);
  return (
    <Link
      href={localizedHref(`/calculators/${calculator.slug}`, locale)}
      className="directory-card rounded-[22px] border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-float"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-extrabold text-brand">{presentation.category}</span>
            <span className="rounded-full bg-paper px-3 py-1 text-xs font-extrabold text-slate-500">{groupMeta.label}</span>
        </div>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl ${groupMeta.softClass} ${groupMeta.accentClass}`}>
          {getCalculatorIcon(calculator.slug)}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-ink">{presentation.title}</h3>
      <p className="mt-3 min-h-20 text-sm font-medium leading-6 text-slate-600">{presentation.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-xs font-bold text-slate-400">{presentation.audience}</p>
        <span className={`text-[11px] font-extrabold ${groupMeta.accentClass}`}>{presentation.badge}</span>
      </div>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand">
        {t("directory.calculate")} <span>↗</span>
      </span>
    </Link>
  );
}

function DirectoryHighlight({
  title,
  items
}: {
  title: string;
  items: CalculatorConfig[];
}) {
  const { locale } = useLanguage();
  return (
    <div className="rounded-[24px] border border-line bg-paper p-5">
      <h3 className="text-lg font-extrabold text-ink">{title}</h3>
      <div className="mt-4 grid gap-2">
        {items.map((calculator) => (
          <Link
            key={calculator.slug}
            href={localizedHref(`/calculators/${calculator.slug}`, locale)}
            className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 transition hover:border-brand hover:text-brand"
          >
            <span className="flex min-w-0 items-center gap-3">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-base ${CALCULATOR_GROUP_META[getCalculatorGroup(calculator.slug)].softClass} ${CALCULATOR_GROUP_META[getCalculatorGroup(calculator.slug)].accentClass}`}>
                {getCalculatorIcon(calculator.slug)}
              </span>
              <span className="block truncate text-sm font-extrabold text-ink">{getLocalizedCalculatorPresentation(calculator, locale).title}</span>
              <span className="mt-1 block text-xs font-semibold text-slate-500">{getLocalizedGroupMeta(locale, getCalculatorGroup(calculator.slug)).label}</span>
            </span>
            <span className="ml-3 text-sm font-extrabold text-brand">↗</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
