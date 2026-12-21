import { calculators, type CalculatorSlug, type ResultRow } from "./calculators";

export type SavedCalculatorResult = {
  id: string;
  slug: CalculatorSlug;
  title: string;
  headline: string;
  subline: string;
  rows: ResultRow[];
  savedAt: string;
  query: string;
};

const registry = new Map<string, CalculatorSlug>(calculators.map(({ slug }) => [slug, slug]));

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function parseSavedResults(raw: string | null): SavedCalculatorResult[] {
  if (!raw) return [];
  let entries: unknown;
  try {
    entries = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(entries)) return [];
  const results: SavedCalculatorResult[] = [];
  const ids = new Set<string>();
  for (const entry of entries) {
    if (!isRecord(entry)) continue;
    const { id, title, headline } = entry;
    const slug = typeof entry.slug === "string" && registry.get(entry.slug);
    if (!slug || typeof id !== "string" || !id || ids.has(id)
      || typeof title !== "string" || typeof headline !== "string") continue;
    const rows = Array.isArray(entry.rows) ? entry.rows.filter((row): row is ResultRow =>
      isRecord(row) && typeof row.label === "string" && typeof row.value === "string"
    ) : [];
    results.push({
      id, slug, title, headline, rows,
      subline: typeof entry.subline === "string" ? entry.subline : "",
      savedAt: typeof entry.savedAt === "string" ? entry.savedAt : "",
      query: typeof entry.query === "string" && entry.query.startsWith("?") ? entry.query : ""
    });
    ids.add(id);
    if (results.length === 12) break;
  }
  return results;
}
