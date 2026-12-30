"use client";

import { ArrowLeft, ArrowUpRight, GraduationCap, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { cityRegions, degrees, teachingLanguages, tr, universities, type Language, type University, type UniversityTier } from "../data/catalog";
import { copy } from "../data/content";
import { universityProfiles, type ProfileProgram, type UniversityProfileId } from "../data/university-profiles";
import { catalogUrl, matchesSearch, normalizeSearch } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import type { DegreeId } from "../lib/search";
import { UniversityLogoBox } from "./university-card";

const tierLabels: Record<UniversityTier, { label: string; className: string }> = {
  "985": { label: "Project 985", className: "uni-tag tier-985" },
  "211": { label: "Project 211", className: "uni-tag tier-211" },
  "double-first-class": { label: "Double First-Class", className: "uni-tag tier-dfc" },
};

const fields = ["degree", "year", "language", "category", "major"] as const;
const degreeOrder: DegreeId[] = ["bachelor", "master", "doctorate"];

const labels = {
  degree: tr("ဘွဲ့အဆင့်", "Degree", "学位"),
  major: tr("ဘာသာရပ်", "Major", "专业"),
  year: tr("ဝင်ခွင့်နှစ်", "Admission year", "招生年份"),
  category: tr("သင်တန်းအုပ်စု", "Program group", "专业类别"),
  language: tr("သင်ကြားမည့်ဘာသာစကား", "Teaching language", "授课语言"),
};
const back = tr("ပင်မစာမျက်နှာ", "Homepage", "首页");
const heading = tr("နိုင်ငံတကာသင်တန်းများ", "International programs", "国际招生专业");
const officialCatalog = tr("တရားဝင် သင်တန်းစာရင်း", "Official program catalog", "官方专业目录");
const medical = tr("ဆေးဘက်ဘွဲ့လွန်", "Medical graduate", "医学研究生");
const otherPrograms = tr("အခြားသင်တန်းများ", "Other programs", "其他专业");
const undergraduateCatalog = tr("ဘွဲ့ကြို ဝင်ခွင့်လမ်းညွှန်", "Undergraduate admissions guide", "本科招生简章");
const graduateCatalog = tr("ဘွဲ့လွန် ဝင်ခွင့်လမ်းညွှန်", "Graduate admissions guide", "研究生招生简章");
const findMajor = tr("ဘာသာရပ် ရှာပါ", "Find a major", "搜索专业");
const noMajors = tr("ကိုက်ညီတဲ့ ဘာသာရပ် မတွေ့ပါ။", "No matching majors.", "没有匹配的专业。");
const officialSource = tr("တရားဝင်ရင်းမြစ်", "Official source", "官方来源");
const pendingCatalog = tr(
  "ဒီကျောင်းအတွက် နိုင်ငံတကာကျောင်းသား ၂၀၂၇ မေဂျာစာရင်းကို အတည်ပြုနိုင်သေးခြင်း မရှိပါ။ တက္ကသိုလ်ရဲ့ တရားဝင် ဝင်ခွင့်စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်။",
  "A 2027 international major list has yet to be verified for this university. See its official admissions source for updates.",
  "该校 2027 年国际学生专业目录尚未核实。请通过学校官方招生页面查看最新信息。",
);
const confirmedCatalog = tr(
  "တက္ကသိုလ်က ထုတ်ပြန်ထားတဲ့ ၂၀၂၇ နိုင်ငံတကာကျောင်းသား မေဂျာစာရင်း။",
  "2027 degree majors published by the university for international students.",
  "学校公布的 2027 年国际学生学历招生专业。",
);

function valueFor(program: ProfileProgram, field: typeof fields[number]) {
  if (field === "major") return program.name.en;
  if (field === "category") return program.category ?? "other";
  return String(program[field]);
}

export function UniversityProfilePage({ id, initialSearch, publishedPrograms }: {
  id: UniversityProfileId;
  initialSearch: string;
  publishedPrograms?: ProfileProgram[];
}) {
  const university: University = universities[id];
  const profile = publishedPrograms
    ? { ...universityProfiles[id], programs: publishedPrograms, coverage: undefined }
    : universityProfiles[id];
  const [search, setSearch] = useState(initialSearch);
  const [majorSearch, setMajorSearch] = useState("");
  const params = new URLSearchParams(search);
  const language = params.get("lang");
  const locale: Language = language === "en" || language === "zh" ? language : "my";
  const fromSearch = params.get("fromSearch") ?? "";
  const catalogLanguage = locale === "zh" ? "zh" : "en";
  const name = university.name[catalogLanguage];
  const location = cityRegions[university.city][locale];

  const availableDegrees = degreeOrder.filter((deg) =>
    profile.programs.some((program) => program.degree === deg),
  );

  // Build map of major -> available degree levels within this university
  const majorDegreeMap = new Map<string, DegreeId[]>();
  for (const program of profile.programs) {
    const existing = majorDegreeMap.get(program.name.en) ?? [];
    if (!existing.includes(program.degree)) {
      existing.push(program.degree);
      majorDegreeMap.set(
        program.name.en,
        degreeOrder.filter((deg) => existing.includes(deg)),
      );
    }
  }

  const results = profile.programs.filter((program) =>
    fields.every((field) => {
      const selected = params.get(field);
      return !selected || selected === valueFor(program, field);
    }),
  );

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-Hans" : locale;
  }, [locale]);

  function saveParams(next: URLSearchParams) {
    const query = next.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    setSearch(query);
  }

  function update(field: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(field, value);
    else next.delete(field);
    saveParams(next);
  }

  function clear() {
    setMajorSearch("");
    const next = new URLSearchParams(window.location.search);
    for (const field of fields) next.delete(field);
    saveParams(next);
  }

  // Reconstruct back-to-search URL with preserved filters + current locale
  const backToSearchUrl = (() => {
    if (!fromSearch) return "";
    const restored = new URLSearchParams(fromSearch);
    if (locale !== "my") restored.set("lang", locale);
    else restored.delete("lang");
    return restored.size ? `/search?${restored}` : "/search";
  })();

  return (
    <main className="shell profile-page" lang={locale === "zh" ? "zh-Hans" : locale}>
      <div className="profile-topbar">
        <div className="profile-back-links">
          {backToSearchUrl && (
            <a className="outline-button" href={backToSearchUrl}>
              <ArrowLeft size={16} />
              {copy.backToSearch[locale]}
            </a>
          )}
          <a className="text-button" href={locale === "my" ? "/#search" : `/?lang=${locale}#search`}>
            <ArrowLeft size={16} />
            {back[locale]}
          </a>
        </div>
        <select
          aria-label={tr("ဘာသာစကား", "Language", "语言")[locale]}
          value={locale}
          onChange={(event) => update("lang", event.target.value)}
        >
          <option value="my">မြန်မာ</option>
          <option value="en">English</option>
          <option value="zh">简体中文</option>
        </select>
      </div>
      <header className="profile-heading">
        <UniversityLogoBox universityId={id} size={74} />
        <div className="profile-heading-info">
          <h1>
            {name}
            {university.acronym ? ` (${university.acronym})` : ""}
          </h1>
          {locale !== "zh" && <p className="uni-card-zh">{university.name.zh}</p>}
          <div className="uni-result-subrow">
            <a className="catalog-link uni-inline-location" href={catalogUrl(locale, { by: "city", city: university.city })}>
              <MapPin size={15} aria-hidden="true" />
              {location}
            </a>
            {university.tiers?.map((tier) => (
              <span key={tier} className={tierLabels[tier].className}>
                {tierLabels[tier].label}
              </span>
            ))}
          </div>
          {availableDegrees.length > 0 && (
            <div className="degree-pill-row profile-degree-summary" aria-label={copy.availableDegrees[locale]}>
              <GraduationCap size={15} className="degree-pill-icon" aria-hidden="true" />
              {availableDegrees.map((deg) => (
                <button
                  key={deg}
                  type="button"
                  className={params.get("degree") === deg ? "degree-pill active" : "degree-pill"}
                  onClick={() => update("degree", params.get("degree") === deg ? "" : deg)}
                >
                  {degrees[deg][locale]}
                </button>
              ))}
            </div>
          )}
        </div>
        {university.website && (
          <a className="outline-button" href={university.website} target="_blank" rel="noreferrer">
            {copy.universityWebsite[locale]}
            <ArrowUpRight size={16} />
          </a>
        )}
      </header>
      <section aria-labelledby="profile-programs" className="profile-programs">
        <div className="profile-section-heading">
          <h2 id="profile-programs">{heading[locale]}</h2>
          <div className="profile-catalog-links">
            <a className="text-button" href={profile.catalog} target="_blank" rel="noreferrer">
              {(profile.graduateCatalog ? undergraduateCatalog : profile.programs.length ? officialCatalog : copy.admissionsGuide)[locale]}
              <ArrowUpRight size={15} />
            </a>
            {profile.graduateCatalog && (
              <a className="text-button" href={profile.graduateCatalog} target="_blank" rel="noreferrer">
                {graduateCatalog[locale]}
                <ArrowUpRight size={15} />
              </a>
            )}
            {profile.links?.map(({ href, label }) => (
              <a className="text-button" href={href} key={href} target="_blank" rel="noreferrer">
                {label[locale]}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
        <p className="muted">{(profile.coverage ?? (profile.programs.length ? confirmedCatalog : pendingCatalog))[locale]}</p>
        {profile.programs.length > 0 && (
          <div className="profile-catalog-layout">
            <aside className="profile-filters" aria-labelledby="profile-filter-title">
              <div className="profile-filter-heading">
                <h3 id="profile-filter-title">
                  <SlidersHorizontal size={17} aria-hidden="true" />
                  {copy.refine[locale]}
                </h3>
                <button className="text-button" type="button" onClick={clear}>
                  {copy.clear[locale]}
                </button>
              </div>
              {fields.map((field) => {
                const options = new Map<string, string>();
                const matchingMajors = new Set<string>();
                const isMajor = field === "major";
                const query = normalizeSearch(majorSearch);
                for (const program of profile.programs) {
                  const value = valueFor(program, field);
                  const label =
                    field === "degree"
                      ? degrees[program.degree][locale]
                      : field === "language"
                        ? teachingLanguages[program.language][locale]
                        : field === "category"
                          ? (program.category === "medical" ? medical : otherPrograms)[locale]
                          : field === "major"
                            ? program.name[catalogLanguage]
                            : value;
                  options.set(value, label);
                  if (isMajor && matchesSearch(Object.values(program.name), query)) matchingMajors.add(value);
                }

                if (field === "category" && options.size === 1) return null;
                const entries = [...options].filter(([value]) => !isMajor || matchingMajors.has(value));
                if (isMajor) {
                  entries.sort(([a], [b]) => {
                    const left = a.toLowerCase();
                    const right = b.toLowerCase();
                    return left < right ? -1 : Number(left > right);
                  });
                }

                return (
                  <fieldset key={field} className="profile-filter-group">
                    <legend>{labels[field][locale]}</legend>
                    {isMajor && (
                      <div className="profile-major-search">
                        <Search size={15} aria-hidden="true" />
                        <input
                          type="search"
                          aria-label={findMajor[locale]}
                          placeholder={findMajor[locale]}
                          value={majorSearch}
                          onChange={(event) => setMajorSearch(event.target.value)}
                        />
                      </div>
                    )}
                    <div className={isMajor ? "profile-filter-options profile-major-options" : "profile-filter-options"}>
                      {[["", copy.any[locale]], ...entries].map(([value, label]) => (
                        <label key={value}>
                          <input
                            type="radio"
                            name={`profile-${field}`}
                            value={value}
                            checked={(params.get(field) ?? "") === value}
                            onChange={() => update(field, value)}
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                      {isMajor && entries.length === 0 && <p className="muted">{noMajors[locale]}</p>}
                    </div>
                  </fieldset>
                );
              })}
            </aside>
            <div className="profile-catalog-results">
              <p className="profile-result-count" role="status">
                {copy.results[locale]} <span className="result-count">{formatCatalogNumber(results.length, locale)}</span>
              </p>
              {results.length === 0 && <p>{copy.noResults[locale]}</p>}
              <div className="profile-program-list">
                {results.map((program) => {
                  const majorDegrees = majorDegreeMap.get(program.name.en) ?? [program.degree];
                  return (
                    <article
                      className="profile-program-row"
                      key={"id" in program && typeof program.id === "string" ? program.id : `${program.degree}:${program.name.en}:${program.year}:${program.language}:${program.department?.en ?? ""}`}
                    >
                      <h3>
                        <a
                          className="catalog-link"
                          href={catalogUrl(locale, { by: "major", q: program.name[catalogLanguage] })}
                        >
                          {program.name[catalogLanguage]}
                        </a>
                      </h3>
                      {program.department && <p>{program.department[catalogLanguage]}</p>}
                      {program.admissionTrack && <p>{program.admissionTrack[locale]}</p>}
                      <dl className="profile-program-details">
                        <div>
                          <dt>{labels.degree[locale]}</dt>
                          <dd>
                            <a
                              className="catalog-link"
                              href={catalogUrl(locale, {
                                by: "degree",
                                degree: program.degree,
                                q: degrees[program.degree][locale],
                              })}
                            >
                              {degrees[program.degree][locale]}
                            </a>
                          </dd>
                        </div>
                        <div>
                          <dt>{labels.language[locale]}</dt>
                          <dd>{teachingLanguages[program.language][locale]}</dd>
                        </div>
                        <div>
                          <dt>{labels.year[locale]}</dt>
                          <dd>{program.year}</dd>
                        </div>
                        {program.years && (
                          <div>
                            <dt>{copy.duration[locale]}</dt>
                            <dd>
                              {formatCatalogNumber(program.years, locale)} {copy.year[locale]}
                            </dd>
                          </div>
                        )}
                        {program.tuition !== undefined && (
                          <div>
                            <dt>{tr("ကျောင်းလခ", "Tuition", "学费")[locale]}</dt>
                            <dd>
                              {formatCatalogNumber(program.tuition, locale)} {copy.feeUnit[locale]}
                            </dd>
                          </div>
                        )}
                      </dl>
                      {majorDegrees.length > 1 && (
                        <div className="program-degree-row">
                          <span className="program-degree-label">
                            <GraduationCap size={14} aria-hidden="true" />
                            {copy.availableDegrees[locale]}:
                          </span>
                          <div className="degree-pill-row">
                            {majorDegrees.map((deg) => (
                              <button
                                key={deg}
                                type="button"
                                className={deg === program.degree ? "degree-pill active" : "degree-pill"}
                                onClick={() => update("degree", deg)}
                              >
                                {degrees[deg][locale]}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      <a className="text-button" href={program.source} target="_blank" rel="noreferrer">
                        {officialSource[locale]}
                        <ArrowUpRight size={15} />
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
