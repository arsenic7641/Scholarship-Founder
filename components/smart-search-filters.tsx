"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRouter } from "next/navigation";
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
  mergeCatalogUrl,
  type FilterKey,
  type SearchParams,
} from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import type { CityId, DegreeId, MajorId, TeachingLanguageId, UniversityId } from "../lib/search";

const cityIds = Object.keys(cities) as CityId[];
const majorIds = Object.keys(majors) as MajorId[];
const degreeIds = Object.keys(degrees) as DegreeId[];
const languageIds = Object.keys(teachingLanguages) as TeachingLanguageId[];
const intakeIds = Object.keys(intakes) as IntakeId[];
const durationOptions = [2, 3, 4, 5] as const;
const tuitionOptions = [20000, 30000, 40000, 50000] as const;

export function SmartSearchFilters({
  locale,
  params,
  availableUniversityIds,
}: {
  locale: Language;
  params: SearchParams;
  availableUniversityIds: UniversityId[];
}) {
  const router = useRouter();

  const city = typeof params.city === "string" ? params.city : "";
  const university = typeof params.university === "string" ? params.university : "";
  const major = typeof params.major === "string" ? params.major : "";
  const degree = typeof params.degree === "string" ? params.degree : "";
  const language = typeof params.language === "string" ? params.language : "";
  const years = typeof params.years === "string" ? params.years : "";
  const tuition = typeof params.tuition === "string" ? params.tuition : "";
  const intake = typeof params.intake === "string" ? params.intake : "";
  const scholarship = params.scholarship === "true";
  const selfFunded = params.selfFunded === "true";
  const q = typeof params.q === "string" ? params.q.trim() : "";

  function applyPatch(patch: Partial<Record<FilterKey, string | undefined>>) {
    router.push(mergeCatalogUrl(locale, params, patch));
  }

  function handleCityChange(nextCity: string) {
    const keepUniversity =
      university &&
      Object.hasOwn(universities, university) &&
      (!nextCity || universities[university as UniversityId].city === nextCity);
    applyPatch({
      city: nextCity || undefined,
      university: keepUniversity ? university : undefined,
      by: nextCity ? "city" : undefined,
    });
  }

  function handleUniversityChange(nextUniversity: string) {
    const schoolCity =
      nextUniversity && Object.hasOwn(universities, nextUniversity)
        ? universities[nextUniversity as UniversityId].city
        : city || undefined;
    applyPatch({
      university: nextUniversity || undefined,
      city: schoolCity,
      by: nextUniversity ? "university" : undefined,
    });
  }

  function clearAll() {
    router.push(catalogUrl(locale, {}));
  }

  // Build active filter chips for transparent filter preservation
  const activeChips: { key: string; label: string; remove: () => void }[] = [];
  if (q) {
    activeChips.push({
      key: "q",
      label: `“${q}”`,
      remove: () => applyPatch({ q: undefined }),
    });
  }
  if (city && Object.hasOwn(cities, city)) {
    activeChips.push({
      key: "city",
      label: `${categoryLabels.city[locale]}: ${cities[city as CityId][locale]}`,
      remove: () => handleCityChange(""),
    });
  }
  if (university && Object.hasOwn(universities, university)) {
    const school = universities[university as UniversityId];
    const shortName = "acronym" in school ? school.acronym : school.name[locale];
    activeChips.push({
      key: "university",
      label: `${categoryLabels.university[locale]}: ${shortName}`,
      remove: () => applyPatch({ university: undefined }),
    });
  }
  if (major && Object.hasOwn(majors, major)) {
    activeChips.push({
      key: "major",
      label: `${categoryLabels.major[locale]}: ${majors[major as MajorId][locale]}`,
      remove: () => applyPatch({ major: undefined }),
    });
  }
  if (degree && Object.hasOwn(degrees, degree)) {
    activeChips.push({
      key: "degree",
      label: `${categoryLabels.degree[locale]}: ${degrees[degree as DegreeId][locale]}`,
      remove: () => applyPatch({ degree: undefined }),
    });
  }
  if (language && Object.hasOwn(teachingLanguages, language)) {
    activeChips.push({
      key: "language",
      label: `${copy.teachingLanguage[locale]}: ${teachingLanguages[language as TeachingLanguageId][locale]}`,
      remove: () => applyPatch({ language: undefined }),
    });
  }
  if (years) {
    activeChips.push({
      key: "years",
      label: `${copy.duration[locale]}: ${formatCatalogNumber(Number(years), locale)} ${copy.year[locale]}`,
      remove: () => applyPatch({ years: undefined }),
    });
  }
  if (tuition) {
    activeChips.push({
      key: "tuition",
      label: `${copy.tuition[locale]}: ≤ ${formatCatalogNumber(Number(tuition), locale)}`,
      remove: () => applyPatch({ tuition: undefined }),
    });
  }
  if (intake && Object.hasOwn(intakes, intake)) {
    activeChips.push({
      key: "intake",
      label: `${copy.intakeYear[locale]}: ${intakes[intake as IntakeId][locale]}`,
      remove: () => applyPatch({ intake: undefined }),
    });
  }
  if (scholarship) {
    activeChips.push({
      key: "scholarship",
      label: copy.scholarshipAvailable[locale],
      remove: () => applyPatch({ scholarship: undefined }),
    });
  }
  if (selfFunded) {
    activeChips.push({
      key: "selfFunded",
      label: copy.selfFundedAvailable[locale],
      remove: () => applyPatch({ selfFunded: undefined }),
    });
  }

  return (
    <section className="smart-filters-panel" aria-labelledby="smart-filters-heading">
      <div className="smart-filters-header">
        <h3 id="smart-filters-heading">
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span>{copy.refine[locale]}</span>
        </h3>
        {activeChips.length > 0 && (
          <button type="button" className="text-button" onClick={clearAll}>
            {copy.clear[locale]}
          </button>
        )}
      </div>

      <div className="smart-filters-grid">
        <label className="filter-field">
          <span>{categoryLabels.city[locale]}</span>
          <select value={city} onChange={(event) => handleCityChange(event.target.value)}>
            <option value="">{copy.any[locale]}</option>
            {cityIds.map((id) => (
              <option key={id} value={id}>{cities[id][locale]}</option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>{categoryLabels.university[locale]}</span>
          <select value={university} onChange={(event) => handleUniversityChange(event.target.value)}>
            <option value="">{copy.any[locale]}</option>
            {availableUniversityIds.map((id) => {
              const school = universities[id];
              const acronym = "acronym" in school ? school.acronym : undefined;
              return (
                <option key={id} value={id}>
                  {school.name[locale]}{acronym ? ` (${acronym})` : ""}
                </option>
              );
            })}
          </select>
        </label>

        <label className="filter-field">
          <span>{categoryLabels.major[locale]}</span>
          <select
            value={major}
            onChange={(event) =>
              applyPatch({
                major: event.target.value || undefined,
                by: event.target.value ? "major" : undefined,
              })
            }
          >
            <option value="">{copy.any[locale]}</option>
            {majorIds.map((id) => (
              <option key={id} value={id}>{majors[id][locale]}</option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>{categoryLabels.degree[locale]}</span>
          <select
            value={degree}
            onChange={(event) =>
              applyPatch({
                degree: event.target.value || undefined,
              })
            }
          >
            <option value="">{copy.any[locale]}</option>
            {degreeIds.map((id) => (
              <option key={id} value={id}>{degrees[id][locale]}</option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>{copy.teachingLanguage[locale]}</span>
          <select value={language} onChange={(event) => applyPatch({ language: event.target.value || undefined })}>
            <option value="">{copy.any[locale]}</option>
            {languageIds.map((id) => (
              <option key={id} value={id}>{teachingLanguages[id][locale]}</option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>{copy.duration[locale]}</span>
          <select value={years} onChange={(event) => applyPatch({ years: event.target.value || undefined })}>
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
          <select value={tuition} onChange={(event) => applyPatch({ tuition: event.target.value || undefined })}>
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
          <select value={intake} onChange={(event) => applyPatch({ intake: event.target.value || undefined })}>
            <option value="">{copy.any[locale]}</option>
            {intakeIds.map((id) => (
              <option key={id} value={id}>{intakes[id][locale]}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="smart-filters-footer">
        <div className="quick-filters-toggles">
          <label className={scholarship ? "filter-checkbox checked" : "filter-checkbox"}>
            <input
              type="checkbox"
              checked={scholarship}
              onChange={(event) => applyPatch({ scholarship: event.target.checked ? "true" : undefined })}
            />
            <span>{copy.scholarshipAvailable[locale]}</span>
          </label>
          <label className={selfFunded ? "filter-checkbox checked" : "filter-checkbox"}>
            <input
              type="checkbox"
              checked={selfFunded}
              onChange={(event) => applyPatch({ selfFunded: event.target.checked ? "true" : undefined })}
            />
            <span>{copy.selfFundedAvailable[locale]}</span>
          </label>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="active-filter-chips" aria-label={tr("ရွေးချယ်ထားသော စစ်ထုတ်မှုများ", "Active filters", "已选筛选条件")[locale]}>
          {activeChips.map((chip) => (
            <button key={chip.key} type="button" className="active-chip" onClick={chip.remove}>
              <span>{chip.label}</span>
              <X size={13} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
