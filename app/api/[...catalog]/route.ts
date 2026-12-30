import { cities, degrees, intakes, majors, teachingLanguages, universities } from "../../../data/catalog";
import { loadCatalog, loadNotices, loadScholarships } from "../../../lib/aaloka";
import { categories, filterKeys, type SearchParams } from "../../../lib/catalog-links";
import { getUniversityCardMeta, searchCatalogDetailed } from "../../../lib/search";

const choices = new Map<string, readonly string[]>([
  ["by", categories], ["city", Object.keys(cities)], ["degree", Object.keys(degrees)],
  ["major", Object.keys(majors)], ["university", Object.keys(universities)],
  ["intake", Object.keys(intakes)], ["language", Object.keys(teachingLanguages)],
  ["years", ["2", "3", "4", "5"]], ["scholarship", ["true", "false"]],
  ["selfFunded", ["true", "false"]], ["lang", ["my", "en", "zh"]],
]);
const allowed = new Set<string>([...filterKeys, "lang"]);

function filters(query: URLSearchParams): SearchParams | null {
  const result: SearchParams = {};
  for (const [key, raw] of query) {
    if (!allowed.has(key) || Object.hasOwn(result, key)) return null;
    const value = raw.trim();
    const values = choices.get(key);
    if (!value || value.length > 150 || (values && !values.includes(value)) ||
        (key === "tuition" && !/^\d{1,9}$/.test(value))) return null;
    result[key] = value;
  }
  return result;
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request, { params }: { params: Promise<{ catalog: string[] }> }) {
  const { catalog } = await params;
  const [resource, id] = catalog;
  const missing = () => json({ error: "not_found" }, 404);
  if (catalog.length > 2 || (id && resource !== "universities")) return missing();
  const query = new URL(request.url).searchParams;
  const args = filters(query);
  if (!args || (resource !== "search" && query.size)) return json({ error: "invalid_filters" }, 400);

  try {
    if (resource === "notices" || resource === "scholarships") {
      const items = resource === "notices" ? await loadNotices() : await loadScholarships();
      return json({ source: process.env.AALOKA_API_ORIGIN?.trim() ? "backend" : "preview", items });
    }
    if (resource !== "search" && resource !== "universities") return missing();
    const { source, index } = await loadCatalog();
    if (resource === "search") return json({ source, ...searchCatalogDetailed(args, index) });

    const items = index.universityIds.map((slug) => ({
      id: slug, ...universities[slug], ...getUniversityCardMeta(slug, index),
    }));
    if (!id) return json({ source, items });
    const school = items.find((item) => item.id === id);
    if (!school) return missing();
    return json({ source, ...school, programs: index.catalog.get(school.id) });
  } catch {
    return json({ error: "catalog_unavailable" }, 503);
  }
}
