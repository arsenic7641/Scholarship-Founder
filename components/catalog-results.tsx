import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";
import {
  cities,
  degrees,
  intakes,
  majors,
  teachingLanguages,
  tr,
  universities,
  type Language,
} from "../data/catalog";
import { copy } from "../data/content";
import { isUniversityProfileId, universityProfileUrl } from "../data/university-profiles";
import { mergeCatalogUrl, serializeFilterParams, type SearchParams } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import {
  searchCatalogDetailed,
  type CityId,
  type MajorId,
  type SearchGroup,
  type SearchIndex,
} from "../lib/search";
import { SmartSearchFilters } from "./smart-search-filters";
import { UniversityResult } from "./university-result";

const noMatches = tr(
  "ကိုက်ညီတဲ့ ကျောင်း သို့မဟုတ် သင်တန်း မတွေ့ပါ။ စစ်ထုတ်မှုများကို ပြောင်းပြီး ထပ်ရှာကြည့်ပါ။",
  "No matching universities or programs. Try adjusting your filters or search terms.",
  "未找到匹配的大学或专业，请尝试调整筛选条件或关键词。",
);
const programDetails = tr("သင်တန်းအသေးစိတ်", "Program details", "专业详情");
const officialSource = tr("တရားဝင်ရင်းမြစ်", "Official source", "官方来源");

function renderGroups(
  groups: SearchGroup[],
  locale: Language,
  params: SearchParams,
  fromSearch: string,
  index: SearchIndex,
) {
  const totalPrograms = groups.reduce((sum, g) => sum + g.programs.length, 0);

  return (
    <div className={totalPrograms === 0 && groups.length > 1 ? "university-directory" : undefined}>
      {groups.map(({ id, programs, universityDegrees, totalCatalogPrograms }) => (
        <UniversityResult
          key={id}
          universityId={id}
          index={index}
          locale={locale}
          detail={params.university === id}
          universityDegrees={universityDegrees}
          totalCatalogPrograms={totalCatalogPrograms}
          params={params}
        >
          {programs.length > 0 ? (
            <div className="card-grid">
              {programs.map((program) => {
                const name = program.name[locale];
                const majorUrl = mergeCatalogUrl(locale, params, {
                  by: "major",
                  q: name,
                  major: undefined,
                });
                const detailsUrl = isUniversityProfileId(id)
                  ? `${universityProfileUrl(
                      id,
                      locale,
                      {
                        degree: program.degree,
                        language: program.language,
                        year: program.year,
                        major: program.name.en,
                      },
                      fromSearch || undefined,
                    )}#profile-programs`
                  : "";

                return (
                  <article key={program.id} className="info-card program-card">
                    <div className="program-card-badges">
                      {program.sample ? (
                        <span className="badge">{copy.sample[locale]}</span>
                      ) : (
                        <span className="badge verified">{copy.verifiedLabel[locale]}</span>
                      )}
                      {program.scholarship && (
                        <span className="badge funding-scholarship">{copy.scholarshipAvailable[locale]}</span>
                      )}
                      {program.selfFunded && (
                        <span className="badge funding-self">{copy.selfFundedAvailable[locale]}</span>
                      )}
                    </div>

                    <h4 className="program-title">
                      <a className="catalog-link" href={majorUrl}>
                        {name}
                      </a>
                    </h4>

                    <p className="program-meta">
                      <span>{teachingLanguages[program.language][locale]}</span>
                      {program.intake && <span> · {intakes[program.intake][locale]}</span>}
                      {program.years !== undefined && (
                        <span> · {formatCatalogNumber(program.years, locale)} {copy.year[locale]}</span>
                      )}
                      {program.tuition !== undefined && (
                        <span> · {formatCatalogNumber(program.tuition, locale)} {copy.feeUnit[locale]}</span>
                      )}
                    </p>

                    {program.department && (
                      <p className="program-department">{program.department[locale === "zh" ? "zh" : "en"]}</p>
                    )}
                    {program.admissionTrack && <p className="program-track">{program.admissionTrack[locale]}</p>}

                    {/* Show all available degree levels for this major at this university */}
                    <div className="program-degree-row" aria-label={copy.availableDegrees[locale]}>
                      <span className="program-degree-label">
                        <GraduationCap size={14} aria-hidden="true" />
                        {copy.availableDegrees[locale]}:
                      </span>
                      <div className="degree-pill-row">
                        {program.availableDegrees.map((deg) => (
                          <a
                            key={deg}
                            className={deg === program.degree ? "degree-pill active" : "degree-pill"}
                            href={mergeCatalogUrl(locale, params, {
                              university: id,
                              city: universities[id].city,
                              degree: deg,
                              q: program.name[locale],
                              by: "major",
                              major: undefined,
                            })}
                          >
                            {degrees[deg][locale]}
                          </a>
                        ))}
                      </div>
                    </div>

                    {(detailsUrl || program.source || program.curriculum) && (
                      <div className="program-sources">
                        {detailsUrl && (
                          <a className="text-button" href={detailsUrl}>
                            {programDetails[locale]}
                          </a>
                        )}
                        {program.source && (
                          <a className="text-button" href={program.source} target="_blank" rel="noreferrer">
                            {officialSource[locale]} <ArrowUpRight size={14} />
                          </a>
                        )}
                        {program.curriculum && (
                          <a className="text-button" href={program.curriculum} target="_blank" rel="noreferrer">
                            {copy.curriculum[locale]} <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : null}
        </UniversityResult>
      ))}
    </div>
  );
}

export function CatalogResults({
  index,
  locale,
  params,
  query,
}: {
  locale: Language;
  params: SearchParams;
  query: string;
  index: SearchIndex;
}) {
  const bundle = searchCatalogDetailed(params, index);
  const {
    exactGroups,
    relatedGroups,
    isMajorSearch,
    matchedClusterLabel,
    totalExactPrograms,
    totalRelatedPrograms,
    availableUniversityIds,
  } = bundle;

  const fromSearch = serializeFilterParams(params);
  const selectedSchool =
    exactGroups.length === 1 && params.university ? universities[exactGroups[0].id].name[locale] : "";
  const selectedMajorTitle =
    typeof params.major === "string" && Object.hasOwn(majors, params.major)
      ? majors[params.major as MajorId][locale]
      : "";
  const selectedCityTitle =
    typeof params.city === "string" && Object.hasOwn(cities, params.city)
      ? cities[params.city as CityId][locale]
      : "";

  const headingContext = query || selectedMajorTitle || selectedSchool || selectedCityTitle;
  const schoolCount = formatCatalogNumber(exactGroups.length, locale);
  const resultCount = formatCatalogNumber(totalExactPrograms, locale);
  const summary =
    totalExactPrograms > 0
      ? tr(
          `ကျောင်း ${schoolCount} ကျောင်း · သင်တန်း ${resultCount} ခု`,
          `${schoolCount} schools · ${resultCount} programs`,
          `${schoolCount} 所大学 · ${resultCount} 个专业`,
        )[locale]
      : tr(`ကျောင်း ${schoolCount} ကျောင်း`, `${schoolCount} schools`, `${schoolCount} 所大学`)[locale];

  const hasAnySample = [...exactGroups, ...relatedGroups].some((group) =>
    group.programs.some((program) => program.sample),
  );

  return (
    <>
      <SmartSearchFilters
        locale={locale}
        params={params}
        availableUniversityIds={availableUniversityIds}
      />

      <section className="results" aria-labelledby="result-title">
        <div className="results-header">
          <div>
            <h2 id="result-title">
              {headingContext ? `${copy.results[locale]} · “${headingContext}”` : copy.results[locale]}
            </h2>
            {exactGroups.length > 0 && <p className="muted">{summary}</p>}
          </div>
          {isMajorSearch && (
            <span className="result-section-tag exact">
              {copy.exactMatches[locale]} · {formatCatalogNumber(totalExactPrograms, locale)}
            </span>
          )}
        </div>

        {hasAnySample && <p className="sample-banner">{copy.sampleNote[locale]}</p>}

        {exactGroups.length === 0 && relatedGroups.length === 0 ? (
          <div className="empty-results-card">
            <p>{noMatches[locale]}</p>
          </div>
        ) : (
          <>
            {exactGroups.length > 0 && renderGroups(exactGroups, locale, params, fromSearch, index)}

            {isMajorSearch && exactGroups.length === 0 && relatedGroups.length > 0 && (
              <div className="empty-results-card">
                <p>
                  {tr(
                    "တိုက်ရိုက်ကိုက်ညီသော မေဂျာ မတွေ့သေးသော်လည်း အောက်ပါ ဆက်စပ်ဘာသာရပ်များကို လေ့လာနိုင်ပါသည်။",
                    "No exact major match found for these filters, but related majors in this field are shown below.",
                    "当前筛选下暂无完全匹配的专业，以下为您展示同领域的相关专业。",
                  )[locale]}
                </p>
              </div>
            )}

            {relatedGroups.length > 0 && (
              <section className="related-majors-section" aria-labelledby="related-majors-title">
                <div className="related-majors-header">
                  <div>
                    <h3 id="related-majors-title">
                      <Sparkles size={18} aria-hidden="true" />
                      <span>{copy.relatedMajors[locale]}</span>
                      <span className="result-count">{formatCatalogNumber(totalRelatedPrograms, locale)}</span>
                    </h3>
                    <p className="muted">
                      {matchedClusterLabel ? `${matchedClusterLabel[locale]} · ` : ""}
                      {copy.relatedMajorsNote[locale]}
                    </p>
                  </div>
                </div>
                {renderGroups(relatedGroups, locale, params, fromSearch, index)}
              </section>
            )}
          </>
        )}
      </section>
    </>
  );
}
