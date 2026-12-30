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
function verified(row: Row) {
  return row.verification_status === "verified" &&
    (!("publication_status" in row) || row.publication_status === "published") &&
    object(row.source) && Boolean(https(row.source.source_url));
}

async function rows(base: string, resource: Resource | "program-funding", signal: AbortSignal,
                    params: Record<string, string> = {}) {
  const items: Row[] = [];
  let offset = 0;
  let total: number | undefined;
  do {
    const url = new URL("/api/v1/" + resource, base);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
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
      if (!object(row)) throw new Error("Invalid record");
      if (resource === "program-funding" || verified(row)) items.push(row);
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
  switch (text(value).toLowerCase().replaceAll("’", "'")) {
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

// Only public university details have labels for department IDs. Keep them scoped by school.
async function readDepartments(base: string, school: string, signal: AbortSignal) {
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/.test(school)) throw new Error("Invalid university ID");
  const url = new URL("/api/v1/universities/" + encodeURIComponent(school), base);
  const response = await fetch(url, { signal, redirect: "error", cache: "no-store" });
  if (!response.ok) throw new Error("University unavailable");
  const detail: unknown = await response.json();
  if (!object(detail) || detail.university_id !== school || !verified(detail) ||
      !Array.isArray(detail.departments)) throw new Error("Inconsistent university detail");
  const labels = new Map<string, { en: string; zh: string }>();
  for (const row of detail.departments) {
    if (!object(row) || !verified(row) || row.university_id !== school) continue;
    const id = text(row.department_id);
    const label = names(row, "name");
    if (id && label.en) labels.set(id, { en: label.en, zh: label.zh });
  }
  return labels;
}

type Route = { school: string; path: string; award: string; offers: Map<string, Row> };

function eligibleRoutes(admissions: Row[], schools: Map<string, UniversityId>) {
  const routes = new Map<string, Route>();
  for (const offer of admissions) {
    const id = text(offer.offer_id);
    const school = text(offer.university_id);
    const path = text(offer.pathway);
    const award = text(offer.scholarship_id);
    if (!id || !schools.has(school) || offer.academic_cycle !== cycle ||
        offer.myanmar_eligibility !== "confirmed" ||
        !["open", "upcoming"].includes(text(offer.lifecycle_status)) ||
        !(path === "scholarship" && award || path === "self_funded" && !award)) continue;
    const key = JSON.stringify([school, path, award]);
    const route = routes.get(key) ?? { school, path, award, offers: new Map<string, Row>() };
    if (route.offers.has(id)) throw new Error("Duplicate offer");
    route.offers.set(id, offer);
    routes.set(key, route);
  }
  return [...routes.values()];
}

// Ask FastAPI for the final matches, including direct offers. A program exclusion
// can suppress a direct offer, and a shared offer alone never proves eligibility.
async function readMatches(base: string, route: Route, signal: AbortSignal) {
  const params: Record<string, string> = {
    university_id: route.school, academic_cycle: cycle, pathway: route.path,
  };
  if (route.award) params.scholarship_id = route.award;
  const matches = await rows(base, "program-funding", signal, params);
  const resolved = new Map<string, Row[]>();
  for (const row of matches) {
    const program = text(row.program_id);
    const direct = row.match === "direct";
    if (!program || !Array.isArray(row.offer_ids) || !row.offer_ids.length ||
        !["direct", "university", "degree", "program"].includes(text(row.match)) ||
        (!direct && (!Array.isArray(row.rule_source_urls) || !row.rule_source_urls.length ||
                     !row.rule_source_urls.every((s) => Boolean(https(s)))))) continue;
    const list: Row[] = [];
    for (const oid of row.offer_ids) {
      const offer = route.offers.get(text(oid));
      if (offer && text(offer.program_id) === (direct ? program : "")) list.push(offer);
    }
    if (list.length) resolved.set(program, list);
  }
  return resolved;
}

// Share the catalog timeout and limit the number of simultaneous follow-up calls.
async function lookups(base: string, schools: Map<string, UniversityId>, programs: Row[],
                       admissions: Row[], signal: AbortSignal) {
  const departments = new Map<string, Awaited<ReturnType<typeof readDepartments>>>();
  const offers = new Map<string, Row[]>();
  const jobs: Array<() => Promise<void>> = [];
  const needed = new Set(programs.filter((p) => text(p.department_id)).map((p) => text(p.university_id)));
  for (const school of needed) {
    if (!schools.has(school)) continue;
    jobs.push(async () => {
      departments.set(school, await readDepartments(base, school, signal));
    });
  }
  for (const route of eligibleRoutes(admissions, schools)) {
    jobs.push(async () => {
      const matches = await readMatches(base, route, signal);
      for (const [id, list] of matches) offers.set(id, [...(offers.get(id) ?? []), ...list]);
    });
  }
  let cursor = 0;
  async function worker() {
    while (cursor < jobs.length) await jobs[cursor++]();
  }
  await Promise.all(Array.from({ length: Math.min(jobs.length, 4) }, worker));
  return { departments, offers };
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

  const { departments, offers } = await lookups(base, schoolIds, programs, admissions, signal);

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
      department: departments.get(text(row.university_id))?.get(text(row.department_id)),
      category: text(row.discipline).toLowerCase() === "medicine" ? "medical" : undefined,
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
