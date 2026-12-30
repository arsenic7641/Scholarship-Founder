"use client";

import { ArrowRight, ArrowUpRight, Megaphone, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { cityRegions, tr, universities, type Language, type University } from "../data/catalog";
import { copy, navigation } from "../data/content";
import { sampleNotices } from "../data/phase2-content";
import { isUniversityProfileId, universityProfileUrl, universityProfiles } from "../data/university-profiles";
import { formatCatalogNumber } from "../lib/catalog-number";
import type { UniversityId } from "../lib/search";
import { routeWithLocale } from "../lib/site-routes";
import { UniversityLogoBox } from "./university-card";

type NoticeFilter = "all" | "official" | "sample";

const filterTabs: { id: NoticeFilter; label: ReturnType<typeof tr> }[] = [
  { id: "all", label: tr("အားလုံး", "All notices", "全部公告") },
  { id: "official", label: tr("၂၀၂၇ တရားဝင် ရင်းမြစ်များ", "Official 2027 sources", "2027 官方来源") },
  { id: "sample", label: tr("နမူနာ ကြေညာချက်များ", "Sample previews", "示例预告") },
];

export function NoticesBoard({ locale }: { locale: Language }) {
  const [filter, setFilter] = useState<NoticeFilter>("all");

  const officialUniversities = (Object.keys(universities) as UniversityId[]).filter((id) => {
    const school: University = universities[id];
    return isUniversityProfileId(id) || Boolean(school.admissions);
  });

  const showOfficial = filter === "all" || filter === "official";
  const showSample = filter === "all" || filter === "sample";

  return (
    <div className="shell phase2-page">
      <header className="phase2-hero">
        <div className="phase2-hero-copy">
          <span className="badge verified">
            <Megaphone size={13} aria-hidden="true" /> {navigation[6][1][locale]}
          </span>
          <h1>
            {tr("ဝင်ခွင့်ကြေညာချက်များနှင့် တရားဝင် ရင်းမြစ်များ", "Admission Notices & Official Sources", "招生公告与官方来源")[locale]}
          </h1>
          <p className="muted">
            {tr(
              "တက္ကသိုလ်အသီးသီး၏ အတည်ပြုပြီးသား ၂၀၂၇ တရားဝင်ဝင်ခွင့်စာမျက်နှာများနှင့် လာမည့်ဝင်ခွင့်ကြေညာချက် ပုံစံနမူနာများကို တစ်နေရာတည်းတွင် စစ်ဆေးနိုင်ပါသည်။",
              "Access verified 2027 university admissions guides directly alongside clearly labeled sample preview notices.",
              "集中查看已核实的 2027 年高校官方招生简章链接及招生动态示例。",
            )[locale]}
          </p>
        </div>
      </header>

      <div className="phase2-pill-row notices-filter-row" role="tablist" aria-label={copy.refine[locale]}>
        {filterTabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            className={filter === id ? "category-tab active" : "category-tab"}
            onClick={() => setFilter(id)}
          >
            {label[locale]}
          </button>
        ))}
      </div>

      {showOfficial && (
        <section className="content-section" aria-labelledby="official-notices-title">
          <div className="section-heading-row">
            <h2 id="official-notices-title">
              {tr("အတည်ပြုပြီးသား တရားဝင် ဝင်ခွင့်လမ်းညွှန်များ", "Verified Official Admissions Sources", "已核实高校官方招生入口")[locale]}
            </h2>
            <span className="badge verified">
              <ShieldCheck size={13} aria-hidden="true" /> {formatCatalogNumber(officialUniversities.length, locale)}{" "}
              {copy.universitiesUnit[locale]}
            </span>
          </div>

          <div className="two-grid">
            {officialUniversities.map((id) => {
              const school: University = universities[id];
              const profileId = isUniversityProfileId(id) ? id : undefined;
              const profile = profileId ? universityProfiles[profileId] : undefined;
              const officialLink = profile?.catalog ?? school.admissions ?? school.website;

              return (
                <article className="info-card notice-official-card" key={id}>
                  <div className="uni-card-top">
                    <UniversityLogoBox universityId={id} size={48} />
                    <div className="uni-card-title-group">
                      <span className="badge verified">{copy.verifiedLabel[locale]}</span>
                      <h3>{school.name[locale]}</h3>
                      <p className="uni-card-zh">
                        {cityRegions[school.city][locale]}
                        {profile && profile.programs.length > 0
                          ? ` · ${formatCatalogNumber(profile.programs.length, locale)} ${copy.programsUnit[locale]}`
                          : ""}
                      </p>
                    </div>
                  </div>
                  {profile?.coverage && <p className="muted">{profile.coverage[locale]}</p>}
                  <div className="program-sources">
                    {profileId && (
                      <a className="text-button" href={universityProfileUrl(profileId, locale)}>
                        {copy.viewDetails[locale]} <ArrowRight size={14} />
                      </a>
                    )}
                    {officialLink && (
                      <a className="text-button" href={officialLink} target="_blank" rel="noreferrer">
                        {copy.admissionsGuide[locale]} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {showSample && (
        <section className="content-section" aria-labelledby="sample-notices-title">
          <div className="section-heading-row">
            <h2 id="sample-notices-title">
              {tr("ကြေညာချက် ဖော်ပြပုံ နမူနာများ", "Notice Feed Previews (Sample Data)", "招生动态展示示例")[locale]}
            </h2>
            <span className="badge">{copy.sample[locale]}</span>
          </div>
          <p className="sample-banner">{copy.sampleNote[locale]}</p>

          <div className="two-grid">
            {sampleNotices.map((notice) => (
              <article className="info-card phase2-card" key={notice.id}>
                <div className="program-card-badges">
                  <span className="badge">{notice.tag[locale]}</span>
                  <span className="badge funding-self">{notice.date[locale]}</span>
                </div>
                <h3>{notice.title[locale]}</h3>
                <p>{notice.summary[locale]}</p>
                {notice.actionHref && notice.actionLabel && (
                  <a className="text-button" href={routeWithLocale(notice.actionHref, locale)}>
                    {notice.actionLabel[locale]} <ArrowRight size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
