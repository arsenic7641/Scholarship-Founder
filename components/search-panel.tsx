"use client";

import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Landmark,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  cities,
  degrees,
  intakes,
  majors,
  teachingLanguages,
  tr,
  universities,
  type IntakeId,
  type Language,
} from "../data/catalog";
import { categoryLabels, copy } from "../data/content";
import {
  catalogUrl,
  extractFilterParams,
  matchesSearch,
  mergeCatalogUrl,
  normalizeSearch,
  type Category,
  type SearchParams,
} from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import type { CityId, DegreeId, MajorId, UniversityId } from "../lib/search";
import { UniversityEmblem } from "./university-emblem";

export type UniversitySuggestion = {
  id: UniversityId;
  cityId: CityId;
  names: string[];
  name: string;
  city: string;
  href: string;
  emblem?: string;
  cropWordmark?: boolean;
};

type StarterTab = "all" | Category;

const starterTabs: { id: StarterTab; icon: typeof Search }[] = [
  { id: "all", icon: Search },
  { id: "city", icon: MapPin },
  { id: "university", icon: Landmark },
  { id: "major", icon: BookOpen },
  { id: "degree", icon: GraduationCap },
];

const durationOptions = [2, 3, 4, 5] as const;
const tuitionOptions = [20000, 30000, 40000, 50000] as const;
const cityIds = Object.keys(cities) as CityId[];
const majorIds = Object.keys(majors) as MajorId[];
const degreeIds = Object.keys(degrees) as DegreeId[];
const intakeIds = Object.keys(intakes) as IntakeId[];

export function SearchPanel({
  locale,
  query,
  params = {},
  schools,
  showQuickFiltersToggle = true,
}: {
  locale: Language;
  query: string;
  params?: SearchParams;
  schools: UniversitySuggestion[];
  showQuickFiltersToggle?: boolean;
}) {
  const router = useRouter();
  const initialCategory: StarterTab =
    params.by === "city" || params.by === "university" || params.by === "major" || params.by === "degree"
      ? params.by
      : "all";

  const [activeTab, setActiveTab] = useState<StarterTab>(initialCategory);
  const [draft, setDraft] = useState(query);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  // Quick filter states for homepage pre-filtering
  const [degree, setDegree] = useState(typeof params.degree === "string" ? params.degree : "");
  const [language, setLanguage] = useState(typeof params.language === "string" ? params.language : "");
  const [years, setYears] = useState(typeof params.years === "string" ? params.years : "");
  const [tuition, setTuition] = useState(typeof params.tuition === "string" ? params.tuition : "");
  const [intake, setIntake] = useState(typeof params.intake === "string" ? params.intake : "");
  const [scholarship, setScholarship] = useState(params.scholarship === "true");
  const [selfFunded, setSelfFunded] = useState(params.selfFunded === "true");

  const activeCity = typeof params.city === "string" ? params.city : "";
  const term = normalizeSearch(draft);

  // Live multi-category autocomplete
  const cityMatches =
    suggestionsOpen && term
      ? cityIds.filter((id) => matchesSearch(Object.values(cities[id]), term)).slice(0, 3)
      : [];
  const schoolMatches =
    suggestionsOpen && term
      ? schools
          .filter((school) => (!activeCity || school.cityId === activeCity) && matchesSearch(school.names, term))
          .slice(0, 4)
      : [];
  const majorMatches =
    suggestionsOpen && term
      ? majorIds.filter((id) => matchesSearch(Object.values(majors[id]), term)).slice(0, 4)
      : [];
  const degreeMatches =
    suggestionsOpen && term
      ? degreeIds.filter((id) => matchesSearch(Object.values(degrees[id]), term)).slice(0, 3)
      : [];
  const hasSuggestions =
    cityMatches.length > 0 || schoolMatches.length > 0 || majorMatches.length > 0 || degreeMatches.length > 0;

  // Universities narrowed by active city for quick starter chips
  const quickSchools = activeCity ? schools.filter((school) => school.cityId === activeCity) : schools.slice(0, 8);

  function buildQuickFilterPatch() {
    return {
      degree: degree || undefined,
      language: language || undefined,
      years: years || undefined,
      tuition: tuition || undefined,
      intake: intake || undefined,
      scholarship: scholarship ? "true" : undefined,
      selfFunded: selfFunded ? "true" : undefined,
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuggestionsOpen(false);
    const trimmed = draft.trim();
    const base = extractFilterParams(params);
    if (trimmed) base.q = trimmed;
    else delete base.q;

    if (activeTab !== "all") base.by = activeTab;
    else delete base.by;

    if (showQuickFiltersToggle) {
      const quick = buildQuickFilterPatch();
      for (const [key, val] of Object.entries(quick)) {
        if (val) base[key] = val;
        else delete base[key];
      }
    }
    router.push(catalogUrl(locale, base));
  }

  function navigateWithStarter(patch: Record<string, string | undefined>) {
    setSuggestionsOpen(false);
    const combined = showQuickFiltersToggle ? { ...buildQuickFilterPatch(), ...patch } : patch;
    router.push(mergeCatalogUrl(locale, params, combined));
  }

  const placeholderByTab: Record<StarterTab, string> = {
    all: copy.placeholder[locale],
    city: tr("မြို့အမည် ရိုက်ရှာပါ (ဥပမာ - ဝူဟန်၊ ပေကျင်း)", "Type a city (e.g. Wuhan, Beijing)", "输入城市（如：武汉、北京）")[locale],
    university: tr("တက္ကသိုလ်အမည် ရိုက်ရှာပါ (ဥပမာ - HUST, WHU)", "Type a university (e.g. HUST, WHU)", "输入大学名称（如：华中科技大学）")[locale],
    major: tr("မေဂျာအမည် ရိုက်ရှာပါ (ဥပမာ - Computer Science)", "Type a major (e.g. Computer Science)", "输入专业名称（如：计算机科学）")[locale],
    degree: tr("ဘွဲ့အဆင့် ရိုက်ရှာပါ (ဥပမာ - Bachelor, Master)", "Type a degree (e.g. Bachelor, Master)", "输入学位（如：本科、硕士）")[locale],
  };

  return (
    <section id="search" className="search-panel" aria-labelledby="search-title">
      <div className="search-panel-head">
        <div>
          <h2 id="search-title">{copy.searchTitle[locale]}</h2>
          <p className="search-subtitle">{copy.searchSubtitle[locale]}</p>
        </div>
        {showQuickFiltersToggle && (
          <button
            type="button"
            className="outline-button search-filter-toggle"
            aria-expanded={filtersExpanded}
            onClick={() => setFiltersExpanded((prev) => !prev)}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>{filtersExpanded ? copy.hideFilters[locale] : copy.moreFilters[locale]}</span>
            {filtersExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        )}
      </div>

      <div className="category-tabs" role="tablist" aria-label={copy.quick[locale]}>
        {starterTabs.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            className={activeTab === id ? "category-tab active" : "category-tab"}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={15} aria-hidden="true" />
            <span>{categoryLabels[id][locale]}</span>
          </button>
        ))}
      </div>

      <form className="search-form" action="/search" method="get" onSubmit={handleSubmit}>
        {locale !== "my" && <input type="hidden" name="lang" value={locale} />}
        {activeTab !== "all" && <input type="hidden" name="by" value={activeTab} />}
        <div
          className="search-input-wrap"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setSuggestionsOpen(false);
          }}
        >
          <div className="search-input">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              name="q"
              aria-label={placeholderByTab[activeTab]}
              placeholder={placeholderByTab[activeTab]}
              value={draft}
              autoComplete="off"
              aria-controls={hasSuggestions ? "smart-search-suggestions" : undefined}
              onFocus={() => setSuggestionsOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSuggestionsOpen(false);
              }}
              onChange={(event) => {
                setDraft(event.target.value);
                setSuggestionsOpen(true);
              }}
            />
          </div>

          {hasSuggestions && (
            <div
              id="smart-search-suggestions"
              className="university-suggestions"
              role="region"
              aria-label={tr("ရှာဖွေမှု အကြံပြုချက်များ", "Search suggestions", "搜索建议")[locale]}
            >
              {cityMatches.length > 0 && (
                <div className="suggestion-group">
                  <p className="suggestion-group-label">{categoryLabels.city[locale]}</p>
                  <ul>
                    {cityMatches.map((cityId) => (
                      <li key={cityId}>
                        <button
                          type="button"
                          className="suggestion-item"
                          onClick={() =>
                            navigateWithStarter({
                              by: "city",
                              city: cityId,
                              university: undefined,
                              q: undefined,
                            })
                          }
                        >
                          <span className="suggestion-icon"><MapPin size={16} /></span>
                          <span><strong>{cities[cityId][locale]}</strong></span>
                          <ArrowRight size={15} className="card-arrow" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {schoolMatches.length > 0 && (
                <div className="suggestion-group">
                  <p className="suggestion-group-label">{categoryLabels.university[locale]}</p>
                  <ul>
                    {schoolMatches.map((school) => (
                      <li key={school.id}>
                        <button
                          type="button"
                          className="suggestion-item"
                          onClick={() =>
                            navigateWithStarter({
                              by: "university",
                              university: school.id,
                              city: school.cityId,
                              q: undefined,
                            })
                          }
                        >
                          {school.emblem ? (
                            <UniversityEmblem src={school.emblem} size={36} cropWordmark={school.cropWordmark} />
                          ) : (
                            <span className="suggestion-icon"><Landmark size={16} /></span>
                          )}
                          <span>
                            <strong>{school.name}</strong>
                            <small>{school.city}</small>
                          </span>
                          <ArrowRight size={15} className="card-arrow" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {majorMatches.length > 0 && (
                <div className="suggestion-group">
                  <p className="suggestion-group-label">{categoryLabels.major[locale]}</p>
                  <ul>
                    {majorMatches.map((majorId) => (
                      <li key={majorId}>
                        <button
                          type="button"
                          className="suggestion-item"
                          onClick={() =>
                            navigateWithStarter({
                              by: "major",
                              major: majorId,
                              q: undefined,
                            })
                          }
                        >
                          <span className="suggestion-icon"><BookOpen size={16} /></span>
                          <span><strong>{majors[majorId][locale]}</strong></span>
                          <ArrowRight size={15} className="card-arrow" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {degreeMatches.length > 0 && (
                <div className="suggestion-group">
                  <p className="suggestion-group-label">{categoryLabels.degree[locale]}</p>
                  <ul>
                    {degreeMatches.map((degreeId) => (
                      <li key={degreeId}>
                        <button
                          type="button"
                          className="suggestion-item"
                          onClick={() =>
                            navigateWithStarter({
                              by: "degree",
                              degree: degreeId,
                              q: undefined,
                            })
                          }
                        >
                          <span className="suggestion-icon"><GraduationCap size={16} /></span>
                          <span><strong>{degrees[degreeId][locale]}</strong></span>
                          <ArrowRight size={15} className="card-arrow" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
        <button className="primary-button" type="submit">
          {copy.search[locale]}
        </button>
      </form>

      {/* Interconnected starter chips for the active category */}
      {activeTab !== "all" && (
        <div className="starter-chips" aria-label={categoryLabels[activeTab][locale]}>
          {activeTab === "city" &&
            cityIds.map((cityId) => (
              <button
                key={cityId}
                type="button"
                className={params.city === cityId ? "starter-chip active" : "starter-chip"}
                onClick={() =>
                  navigateWithStarter({
                    by: "city",
                    city: cityId,
                    university: undefined,
                    q: undefined,
                  })
                }
              >
                <MapPin size={13} aria-hidden="true" />
                <span>{cities[cityId][locale]}</span>
              </button>
            ))}

          {activeTab === "university" &&
            quickSchools.map((school) => {
              const uni = universities[school.id];
              const label = "acronym" in uni ? uni.acronym : uni.name[locale];
              return (
                <button
                  key={school.id}
                  type="button"
                  className={params.university === school.id ? "starter-chip active" : "starter-chip"}
                  onClick={() =>
                    navigateWithStarter({
                      by: "university",
                      university: school.id,
                      city: uni.city,
                      q: undefined,
                    })
                  }
                >
                  <Landmark size={13} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}

          {activeTab === "major" &&
            majorIds.map((majorId) => (
              <button
                key={majorId}
                type="button"
                className={params.major === majorId ? "starter-chip active" : "starter-chip"}
                onClick={() =>
                  navigateWithStarter({
                    by: "major",
                    major: majorId,
                    q: undefined,
                  })
                }
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>{majors[majorId][locale]}</span>
              </button>
            ))}

          {activeTab === "degree" &&
            degreeIds.map((degreeId) => (
              <button
                key={degreeId}
                type="button"
                className={params.degree === degreeId ? "starter-chip active" : "starter-chip"}
                onClick={() =>
                  navigateWithStarter({
                    by: "degree",
                    degree: degreeId,
                    q: undefined,
                  })
                }
              >
                <GraduationCap size={13} aria-hidden="true" />
                <span>{degrees[degreeId][locale]}</span>
              </button>
            ))}
        </div>
      )}

      {/* Expandable quick filters on homepage */}
      {showQuickFiltersToggle && filtersExpanded && (
        <div className="quick-filters-drawer">
          <div className="quick-filters-grid">
            <label className="filter-field">
              <span>{categoryLabels.degree[locale]}</span>
              <select value={degree} onChange={(event) => setDegree(event.target.value)}>
                <option value="">{copy.any[locale]}</option>
                {degreeIds.map((id) => (
                  <option key={id} value={id}>{degrees[id][locale]}</option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>{copy.teachingLanguage[locale]}</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                <option value="">{copy.any[locale]}</option>
                {(Object.keys(teachingLanguages) as (keyof typeof teachingLanguages)[]).map((id) => (
                  <option key={id} value={id}>{teachingLanguages[id][locale]}</option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>{copy.duration[locale]}</span>
              <select value={years} onChange={(event) => setYears(event.target.value)}>
                <option value="">{copy.any[locale]}</option>
                {durationOptions.map((y) => (
                  <option key={y} value={String(y)}>
                    {formatCatalogNumber(y, locale)} {copy.year[locale]}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>{copy.tuition[locale]}</span>
              <select value={tuition} onChange={(event) => setTuition(event.target.value)}>
                <option value="">{copy.any[locale]}</option>
                {tuitionOptions.map((fee) => (
                  <option key={fee} value={String(fee)}>
                    ≤ {formatCatalogNumber(fee, locale)} {copy.feeUnit[locale]}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>{copy.intakeYear[locale]}</span>
              <select value={intake} onChange={(event) => setIntake(event.target.value)}>
                <option value="">{copy.any[locale]}</option>
                {intakeIds.map((id) => (
                  <option key={id} value={id}>{intakes[id][locale]}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="quick-filters-toggles">
            <label className="filter-checkbox">
              <input type="checkbox" checked={scholarship} onChange={(event) => setScholarship(event.target.checked)} />
              <span>{copy.scholarshipAvailable[locale]}</span>
            </label>
            <label className="filter-checkbox">
              <input type="checkbox" checked={selfFunded} onChange={(event) => setSelfFunded(event.target.checked)} />
              <span>{copy.selfFundedAvailable[locale]}</span>
            </label>
          </div>
        </div>
      )}
    </section>
  );
}
