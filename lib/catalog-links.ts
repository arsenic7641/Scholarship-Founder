import type { Language } from "../data/catalog";

export const categories = ["city", "university", "major", "degree"] as const;
export type Category = typeof categories[number];
export type SearchParams = Record<string, string | string[] | undefined>;

export const filterKeys = [
  "by",
  "q",
  "city",
  "university",
  "major",
  "degree",
  "language",
  "years",
  "tuition",
  "intake",
  "scholarship",
  "selfFunded",
  "from",
] as const;

export type FilterKey = typeof filterKeys[number];

export function readLocale(language: SearchParams["lang"]): Language {
  return language === "en" || language === "zh" ? language : "my";
}

export function extractFilterParams(params: SearchParams): Record<string, string> {
  const result: Record<string, string> = {};
  for (const key of filterKeys) {
    const value = params[key];
    if (typeof value === "string" && value.trim()) {
      result[key] = value.trim();
    }
  }
  return result;
}

export function catalogUrl(locale: Language, options: Record<string, string> = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(options)) {
    if (value) params.set(key, value);
  }
  if (locale !== "my") params.set("lang", locale);
  return params.size ? `/search?${params}` : "/search";
}

export function mergeCatalogUrl(
  locale: Language,
  current: SearchParams,
  patch: Partial<Record<FilterKey, string | undefined>>,
) {
  const next = extractFilterParams(current);
  for (const [key, value] of Object.entries(patch)) {
    if (value && value.trim()) next[key] = value.trim();
    else delete next[key];
  }
  return catalogUrl(locale, next);
}

export function serializeFilterParams(params: SearchParams): string {
  const extracted = extractFilterParams(params);
  const query = new URLSearchParams(extracted);
  return query.toString();
}

export function normalizeSearch(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
}

export function matchesSearch(names: string[], query: string) {
  if (!query) return true;
  return names.some((name) => normalizeSearch(name).includes(query));
}
