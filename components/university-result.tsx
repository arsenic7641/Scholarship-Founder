import { ExternalLink, GraduationCap, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { cityRegions, degrees, tr, universities, type Language, type University, type UniversityTier } from "../data/catalog";
import { copy } from "../data/content";
import { isUniversityProfileId, universityProfileUrl } from "../data/university-profiles";
import { mergeCatalogUrl, serializeFilterParams, type SearchParams } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import type { DegreeId, SearchIndex, UniversityId } from "../lib/search";
import { UniversityCard, UniversityLogoBox } from "./university-card";

const officialCatalogNote = tr(
  "သင်တန်းစာရင်းနဲ့ လျှောက်ထားပုံကို ကျောင်းရဲ့ တရားဝင်စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်။",
  "See the university’s admissions site for its program list and application information.",
  "请查看学校官网的专业目录和申请信息。",
);

const tierLabels: Record<UniversityTier, { label: string; className: string }> = {
  "985": { label: "Project 985", className: "uni-tag tier-985" },
  "211": { label: "Project 211", className: "uni-tag tier-211" },
  "double-first-class": { label: "Double First-Class", className: "uni-tag tier-dfc" },
};

export function UniversityResult({
  index,
  universityId,
  locale,
  children,
  detail,
  universityDegrees = [],
  totalCatalogPrograms = 0,
  params = {},
}: {
  index: SearchIndex;
  universityId: UniversityId;
  locale: Language;
  children: ReactNode;
  detail: boolean;
  universityDegrees?: DegreeId[];
  totalCatalogPrograms?: number;
  params?: SearchParams;
}) {
  // In directory grid view (no expanded programs below), render the full clean CSCA-style UniversityCard
  if (!children && !detail) {
    return <UniversityCard index={index} universityId={universityId} locale={locale} params={params} />;
  }

  const university: University = universities[universityId];
  const profileId = isUniversityProfileId(universityId) ? universityId : undefined;
  const location = cityRegions[university.city][locale];
  const officialUrl = university.admissions ?? university.website;
  const fromSearch = serializeFilterParams(params);
  const forwardedDegree =
    params.degree === "bachelor" || params.degree === "master" || params.degree === "doctorate"
      ? params.degree
      : undefined;
  const forwardedLanguage =
    params.language === "english" || params.language === "chinese" ? params.language : undefined;

  const schoolUrl = profileId
    ? universityProfileUrl(
        profileId,
        locale,
        { degree: forwardedDegree, language: forwardedLanguage },
        fromSearch || undefined,
      )
    : mergeCatalogUrl(locale, params, {
        by: "university",
        university: universityId,
        city: university.city,
      });

  return (
    <section className="university-result">
      <header className="university-result-header">
        <UniversityLogoBox universityId={universityId} size={58} />
        <div className="university-result-meta">
          <div className="uni-result-title-block">
            <h3>
              {detail ? (
                <>
                  {university.name[locale]}
                  {university.acronym && ` (${university.acronym})`}
                </>
              ) : (
                <a className="catalog-link" href={schoolUrl}>
                  {university.name[locale]}
                  {university.acronym && ` (${university.acronym})`}
                </a>
              )}
            </h3>
            {locale !== "zh" && <p className="uni-card-zh">{university.name.zh}</p>}
          </div>
          <div className="uni-result-subrow">
            <a
              className="catalog-link uni-inline-location"
              href={mergeCatalogUrl(locale, params, { by: "city", city: university.city, university: undefined })}
            >
              <MapPin size={14} aria-hidden="true" />
              {location}
            </a>
            {totalCatalogPrograms > 0 && (
              <span className="muted">
                · {formatCatalogNumber(totalCatalogPrograms, locale)} {copy.programsUnit[locale]}
              </span>
            )}
            {university.tiers?.map((tier) => (
              <span key={tier} className={tierLabels[tier].className}>
                {tierLabels[tier].label}
              </span>
            ))}
          </div>
          {universityDegrees.length > 0 && (
            <div className="degree-pill-row" aria-label={copy.availableDegrees[locale]}>
              <GraduationCap size={14} className="degree-pill-icon" aria-hidden="true" />
              {universityDegrees.map((deg) => (
                <a
                  key={deg}
                  className={params.degree === deg ? "degree-pill active" : "degree-pill"}
                  href={mergeCatalogUrl(locale, params, {
                    university: universityId,
                    city: university.city,
                    degree: deg,
                  })}
                >
                  {degrees[deg][locale]}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="university-result-actions">
          {profileId && !detail && (
            <a className="uni-primary-cta compact" href={schoolUrl}>
              {copy.viewDetails[locale]}
            </a>
          )}
          {officialUrl && (
            <a
              className="uni-external-btn"
              href={officialUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${university.name.en} — ${copy.universityWebsite[locale]}`}
              title={copy.universityWebsite[locale]}
            >
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>
      {detail && university.admissions && !children && (
        <p className="university-admissions-note">{officialCatalogNote[locale]}</p>
      )}
      {children}
    </section>
  );
}
