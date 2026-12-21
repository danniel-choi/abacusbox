import { calculators, type CalculatorSlug } from "./calculators";

const bySlug = new Map<string, CalculatorSlug>(calculators.map(({ slug }) => [slug, slug]));

export function createCalculatorListStorage(key: string, limit: number) {
  function snapshot(): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function parse(raw: string | null): CalculatorSlug[] {
    if (!raw) return [];
    try {
      const entries: unknown = JSON.parse(raw);
      if (!Array.isArray(entries)) return [];
      const slugs = new Set<CalculatorSlug>();
      for (const entry of entries) {
        const slug = bySlug.get(entry);
        if (slug) slugs.add(slug);
        if (slugs.size === limit) break;
      }
      return Array.from(slugs);
    } catch {
      return [];
    }
  }

  function write(slugs: CalculatorSlug[] | null) {
    try {
      if (slugs === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, JSON.stringify(slugs.slice(0, limit)));
    } catch {
      return false;
    }
    window.dispatchEvent(new Event(key));
    return true;
  }

  function subscribe(notify: () => void) {
    function onStorage(event: StorageEvent) {
      if (event.key === key || event.key === null) notify();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener(key, notify);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(key, notify);
    };
  }

  return { snapshot, parse, write, subscribe };
}

export const favoriteCalculators = createCalculatorListStorage("calcrule:favorite-calculators", 12);

export function toggleFavoriteCalculator(slug: CalculatorSlug) {
  const current = favoriteCalculators.parse(favoriteCalculators.snapshot());
  return favoriteCalculators.write(current.includes(slug)
    ? current.filter((item) => item !== slug)
    : [slug, ...current]);
}
