import { ExternalLink, Globe2, GraduationCap, MapPin } from "lucide-react";
import {
  cityRegions,
  degrees,
  tr,
  universities,
  type Language,
  type University,
  type UniversityTier,
} from "../data/catalog";
import { copy } from "../data/content";
import { isUniversityProfileId, universityProfileUrl, universityProfiles } from "../data/university-profiles";
import { catalogUrl, mergeCatalogUrl, serializeFilterParams, type SearchParams } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import { getUniversityCardMeta, previewIndex, type SearchIndex, type UniversityId } from "../lib/search";
import { UniversityEmblem } from "./university-emblem";

const tierLabels: Record<UniversityTier, { label: string; className: string }> = {
  "985": { label: "Project 985", className: "uni-tag tier-985" },
  "211": { label: "Project 211", className: "uni-tag tier-211" },
  "double-first-class": { label: "Double First-Class", className: "uni-tag tier-dfc" },
};

export function UniversityLogoBox({
  universityId,
  size = 56,
}: {
  universityId: UniversityId;
  size?: number;
}) {
  const university: University = universities[universityId];
  const profileId = isUniversityProfileId(universityId) ? universityId : undefined;
  const profile = profileId ? universityProfiles[profileId] : undefined;
  const emblem = university.emblem ?? profile?.emblem;
  const cropWordmark = university.cropWordmark ?? profile?.cropWordmark;
  const initials = university.acronym ?? university.name.en.slice(0, 3).toUpperCase();

  return (
    <span className="uni-logo-box" style={{ width: size, height: size }}>
      {emblem ? (
        <UniversityEmblem src={emblem} size={size - 10} cropWordmark={cropWordmark} />
      ) : (
        <span className="uni-monogram" aria-hidden="true">
          {initials}
        </span>
      )}
    </span>
  );
}

export function UniversityCard({
  index,
  universityId,
  locale,
  params,
}: {
  universityId: UniversityId;
  locale: Language;
  params?: SearchParams;
  index: SearchIndex;
}) {
  const university: University = universities[universityId];
  const profileId = isUniversityProfileId(universityId) ? universityId : undefined;
  const meta = getUniversityCardMeta(universityId, index);
  const location = cityRegions[university.city][locale];
  const officialUrl = university.admissions ?? university.website;
  const fromSearch = params ? serializeFilterParams(params) : "";
  const forwardedDegree =
    params?.degree === "bachelor" || params?.degree === "master" || params?.degree === "doctorate"
      ? params.degree
      : undefined;
  const forwardedLanguage =
    params?.language === "english" || params?.language === "chinese" ? params.language : undefined;

  const detailsHref = profileId
    ? universityProfileUrl(
        profileId,
        locale,
        { degree: forwardedDegree, language: forwardedLanguage },
        fromSearch || undefined,
      )
    : params
      ? mergeCatalogUrl(locale, params, {
          by: "university",
          university: universityId,
          city: university.city,
        })
      : catalogUrl(locale, {
          by: "university",
          university: universityId,
          city: university.city,
        });

  const overviewText = meta.hasVerified2027
    ? copy.verifiedOverviewNote[locale]
    : university.admissions || index !== previewIndex
      ? copy.officialLinkOverviewNote[locale]
      : copy.sampleOverviewNote[locale];

  return (
    <article className="uni-info-card">
      <div className="uni-card-top">
        <UniversityLogoBox universityId={universityId} size={56} />
        <div className="uni-card-title-group">
          <h3>
            <a className="uni-card-title-link" href={detailsHref}>
              {university.name[locale]}
            </a>
          </h3>
          {locale !== "zh" && <p className="uni-card-zh">{university.name.zh}</p>}
        </div>
      </div>

      <p className="uni-card-location">
        <MapPin size={15} aria-hidden="true" />
        <span>{location}</span>
      </p>

      <div className="uni-card-tags">
        {meta.hasVerified2027 ? (
          <span className="uni-tag tag-verified">{copy.updates2027[locale]}</span>
        ) : index === previewIndex ? (
          <span className="uni-tag tag-sample">{copy.sample[locale]}</span>
        ) : null}
        {meta.hasEnglish && (
          <span className="uni-tag tag-english">
            <Globe2 size={12} aria-hidden="true" />
            {copy.englishAvailable[locale]}
          </span>
        )}
        {university.tiers?.map((tier) => (
          <span key={tier} className={tierLabels[tier].className}>
            {tierLabels[tier].label}
          </span>
        ))}
      </div>

      <div className="uni-callout-box">
        <p className="uni-callout-label">{copy.admissionsOverview[locale]}</p>
        <p className="uni-callout-text">{overviewText}</p>
      </div>

      {meta.degrees.length > 0 && (
        <div className="degree-pill-row uni-card-degrees" aria-label={copy.availableDegrees[locale]}>
          <GraduationCap size={14} className="degree-pill-icon" aria-hidden="true" />
          {meta.degrees.map((deg) =>
            params ? (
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
            ) : (
              <a
                key={deg}
                className="degree-pill"
                href={catalogUrl(locale, {
                  university: universityId,
                  city: university.city,
                  degree: deg,
                })}
              >
                {degrees[deg][locale]}
              </a>
            ),
          )}
        </div>
      )}

      <p className="uni-card-count">
        {meta.programCount > 0 ? (
          <>
            {copy.listedPrograms[locale]} · <strong>{formatCatalogNumber(meta.programCount, locale)}</strong>
          </>
        ) : (
          tr("တရားဝင် ဝင်ခွင့်လမ်းညွှန် ချိတ်ဆက်ထားသည်", "Official admissions portal linked", "已链接官方招生页面")[locale]
        )}
      </p>

      <div className="uni-card-actions">
        <a className="uni-primary-cta" href={detailsHref}>
          {copy.viewDetails[locale]}
        </a>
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
    </article>
  );
}
