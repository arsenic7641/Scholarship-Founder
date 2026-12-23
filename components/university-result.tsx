import { ArrowUpRight, GraduationCap, Landmark } from "lucide-react";
import type { ReactNode } from "react";
import { cities, degrees, tr, universities, type Language, type University } from "../data/catalog";
import { copy } from "../data/content";
import { isUniversityProfileId, universityProfileUrl, universityProfiles } from "../data/university-profiles";
import { mergeCatalogUrl, serializeFilterParams, type SearchParams } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import type { DegreeId, UniversityId } from "../lib/search";
import { CatalogPhoto } from "./catalog-photo";
import { UniversityEmblem } from "./university-emblem";

const internationalAdmissions = tr("နိုင်ငံတကာ ဝင်ခွင့်အချက်အလက်", "International admissions", "国际学生招生");
const officialCatalogNote = tr(
  "သင်တန်းစာရင်းနဲ့ လျှောက်ထားပုံကို ကျောင်းရဲ့ တရားဝင်စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်။",
  "See the university’s admissions site for its program list and application information.",
  "请查看学校官网的专业目录和申请信息。",
);
const viewPrograms = tr("သင်တန်းများ ကြည့်ရန်", "View programs", "查看专业目录");

export function UniversityResult({
  universityId,
  locale,
  children,
  detail,
  universityDegrees = [],
  totalCatalogPrograms = 0,
  params = {},
}: {
  universityId: UniversityId;
  locale: Language;
  children: ReactNode;
  detail: boolean;
  universityDegrees?: DegreeId[];
  totalCatalogPrograms?: number;
  params?: SearchParams;
}) {
  const university: University = universities[universityId];
  const profileId = isUniversityProfileId(universityId) ? universityId : undefined;
  const profile = profileId ? universityProfiles[profileId] : undefined;
  const city = cities[university.city][locale];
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
        <CatalogPhoto id={universityId} sizes="(max-width: 540px) 100vw, 220px" />
        {profile?.emblem ? (
          <UniversityEmblem src={profile.emblem} size={52} cropWordmark={profile.cropWordmark} />
        ) : (
          <span className="icon-tile"><Landmark size={22} aria-hidden="true" /></span>
        )}
        <div className="university-result-meta">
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
          <p>
            <a
              className="catalog-link"
              href={mergeCatalogUrl(locale, params, { by: "city", city: university.city, university: undefined })}
            >
              {city}
            </a>
            {totalCatalogPrograms > 0 && (
              <> · {formatCatalogNumber(totalCatalogPrograms, locale)} {copy.programsUnit[locale]}</>
            )}
          </p>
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
            <a className="outline-button" href={schoolUrl}>
              {viewPrograms[locale]}
            </a>
          )}
          {university.admissions ? (
            <a className="outline-button" href={university.admissions} target="_blank" rel="noreferrer">
              {internationalAdmissions[locale]} <ArrowUpRight size={16} />
            </a>
          ) : (
            university.website && (
              <a className="outline-button" href={university.website} target="_blank" rel="noreferrer">
                {copy.universityWebsite[locale]} <ArrowUpRight size={16} />
              </a>
            )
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
