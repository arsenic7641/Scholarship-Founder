import "server-only";
import { universities, tr } from "../data/catalog";
import { noticeItems, scholarshipItems } from "../data/content";
import { buildSearchIndex, previewIndex, type RawCatalogProgram, type UniversityId } from "./search";

type Resource = "universities" | "programs" | "admissions" | "scholarships" | "notices";
type Row = Record<string, unknown>;
const pageSize = 100;
const cycle = "2027-2028";
const slugs = Object.keys(universities) as UniversityId[];

const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
const plain = (value: string) => tr(value, value, value);
function object(value: unknown): value is Row {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function https(value: unknown) {
  try {
    const url = new URL(text(value));
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { /* Missing or invalid evidence. */ }
  return undefined;
}

function origin() {
  const value = process.env.AALOKA_API_ORIGIN?.trim();
  if (!value) return undefined;
  const url = new URL(value);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
      url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Invalid AALOKA_API_ORIGIN");
  }
  return url.origin;
}

// Only read the public V2 lists. Never forward user headers or let query input select an upstream.
async function rows(base: string, resource: Resource, signal: AbortSignal) {
  const items: Row[] = [];
  let offset = 0;
  let total: number | undefined;
  do {
    const url = new URL("/api/v1/" + resource, base);
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("offset", String(offset));
    if (resource === "admissions") url.searchParams.set("academic_cycle", cycle);
    const response = await fetch(url, { signal, redirect: "error", cache: "no-store" });
    if (!response.ok) throw new Error("Public catalog unavailable");
    const page: unknown = await response.json();
    if (!object(page) || !Array.isArray(page.items) || page.offset !== offset ||
        typeof page.total !== "number" || !Number.isSafeInteger(page.total) ||
        page.total < 0 || page.total > 10000 || (total !== undefined && page.total !== total) ||
        page.items.length !== Math.min(pageSize, page.total - offset)) {
      throw new Error("Invalid or inconsistent catalog page");
    }
    total = page.total;
    for (const row of page.items) {
      if (!object(row) || !object(row.source)) throw new Error("Invalid record");
      if (row.verification_status !== "verified") continue;
      if ("publication_status" in row && row.publication_status !== "published") continue;
      if (https(row.source.source_url)) items.push(row);
    }
    offset += page.items.length;
  } while (offset < total);
  return items;
}

function names(row: Row, prefix: string) {
  const en = text(row[prefix + "_en"]);
  const zh = text(row[prefix + "_zh"]);
  const my = text(row[prefix + "_my"]);
  const fallback = en || zh || my;
  return tr(my || fallback, en || fallback, zh || fallback);
}

function degreeOf(value: unknown) {
  switch (text(value).toLowerCase()) {
    case "bachelor": case "bachelor's": case "undergraduate": return "bachelor";
    case "master": case "master's": return "master";
    case "phd": case "doctoral": case "doctorate": return "doctorate";
  }
}

// Do not infer a scholarship from another degree at the same university.
function funding(offers: Row[]) {
  // A single card covers every available pathway. Only display an unambiguous annual price.
  const fees = new Set<number>();
  let complete = true;
  for (const offer of offers) {
    const amount = text(offer.tuition_amount);
    if (offer.currency === "CNY" && ["year", "annual", "per year", "yearly"].includes(text(offer.fee_period).toLowerCase())
        && /^\d{1,15}(\.\d{1,4})?$/.test(amount)) {
      fees.add(Number(amount));
    } else {
      complete = false;
    }
  }
  return {
    scholarship: offers.some((o) => o.pathway === "scholarship"),
    selfFunded: offers.some((o) => o.pathway === "self_funded"),
    tuition: complete && fees.size === 1 ? [...fees][0] : undefined,
  };
}

export async function loadCatalog() {
  const base = origin();
  if (!base) return { source: "preview" as const, index: previewIndex };
  const signal = AbortSignal.timeout(8000);
  const [schools, programs, admissions] = await Promise.all([
    rows(base, "universities", signal), rows(base, "programs", signal), rows(base, "admissions", signal),
  ]);

  // V2 uses opaque IDs. Map only exact named schools already supported by the UI.
  const schoolIds = new Map<string, UniversityId>();
  const catalog = new Map<UniversityId, RawCatalogProgram[]>();
  for (const school of schools) {
    const id = text(school.university_id);
    const slug = slugs.find((s) => universities[s].name.en === text(school.name_en));
    if (!slug || !id || (school.city && text(school.city).toLowerCase() !== universities[slug].city)) continue;
    if (catalog.has(slug) || schoolIds.has(id)) throw new Error("Ambiguous university");
    schoolIds.set(id, slug);
    catalog.set(slug, []);
  }

  const offers = new Map<string, Row[]>();
  for (const row of admissions) {
    const id = text(row.program_id);
    if (!id || (row.pathway !== "scholarship" && row.pathway !== "self_funded") ||
        row.academic_cycle !== cycle || row.myanmar_eligibility !== "confirmed" ||
        !["open", "upcoming"].includes(text(row.lifecycle_status))) continue;
    const list = offers.get(id) ?? [];
    list.push(row);
    offers.set(id, list);
  }

  const seen = new Set<string>();
  for (const row of programs) {
    const slug = schoolIds.get(text(row.university_id));
    const id = text(row.program_id);
    const degree = degreeOf(row.degree_level);
    const language = text(row.teaching_language).toLowerCase();
    const name = names(row, "program_name");
    const evidence = object(row.source) ? row.source : {};
    const source = https(evidence.source_url);
    if (!slug || !id || !source || !name.en || !degree || evidence.academic_cycle !== cycle ||
        (language !== "english" && language !== "chinese")) continue;
    if (seen.has(id)) throw new Error("Duplicate program");
    seen.add(id);
    const duration = Number(row.duration_years);
    catalog.get(slug)!.push({
      id, degree, language, name, source, year: 2027, intake: "2027", sample: false,
      years: Number.isFinite(duration) && duration > 0 ? duration : undefined,
      ...funding((offers.get(id) ?? []).filter((o) => o.university_id === row.university_id)),
    });
  }
  return { source: "backend" as const, index: buildSearchIndex(catalog) };
}

export async function loadScholarships() {
  const base = origin();
  if (!base) return scholarshipItems.map((item) => ({
    ...item, id: item.target, url: undefined as string | undefined,
  }));
  const items = await rows(base, "scholarships", AbortSignal.timeout(8000));
  return items.map((row) => ({
    id: text(row.scholarship_id), tag: plain(text(row.category) || text(row.provider)),
    title: names(row, "name"), description: plain(text(row.overview)), sample: false,
    target: undefined, url: https(row.official_url) ?? https((row.source as Row).source_url),
  }));
}

export async function loadNotices() {
  const base = origin();
  if (!base) return noticeItems.map((item, i) => ({
    ...item, id: "preview-" + i, sample: true, url: undefined as string | undefined,
  }));
  const items = await rows(base, "notices", AbortSignal.timeout(8000));
  return items.map((row) => ({
    id: text(row.notice_id), date: plain(text(row.announcement_date) || text(row.academic_cycle)),
    title: names(row, "title"), description: plain(text(row.summary)), sample: false,
    url: https((row.source as Row).source_url),
  }));
}
