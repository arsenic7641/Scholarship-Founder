"use client";

import { ArrowRight, BookOpen, MapPin, ShieldCheck, Users } from "lucide-react";
import { useState } from "react";
import { tr, type Language } from "../data/catalog";
import { copy, navigation } from "../data/content";
import { communityFields, communityTopics, type CommunityFieldId } from "../data/phase2-content";
import { catalogUrl } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";

const fieldIds = Object.keys(communityFields) as CommunityFieldId[];

export function CommunityHub({ locale }: { locale: Language }) {
  const [selectedField, setSelectedField] = useState<CommunityFieldId>("all");

  const visibleTopics =
    selectedField === "all"
      ? communityTopics
      : communityTopics.filter((topic) => topic.field === selectedField);

  return (
    <div className="shell phase2-page">
      <header className="phase2-hero">
        <div className="phase2-hero-copy">
          <span className="badge verified">
            <Users size={13} aria-hidden="true" /> {navigation[5][1][locale]}
          </span>
          <h1>
            {tr(
              "မြန်မာကျောင်းသားနှင့် သုတေသီများ အသိုင်းအဝိုင်း",
              "Myanmar Academic & Research Community",
              "缅甸在华学生与科研交流社区",
            )[locale]}
          </h1>
          <p className="muted">
            {tr(
              "တရုတ်နိုင်ငံရှိ မြန်မာကျောင်းသားများနှင့် သုတေသီများအကြား ဘာသာရပ်အလိုက် အတွေ့အကြုံမျှဝေရန်နှင့် သုတေသနချိတ်ဆက်ရန် နေရာဖြစ်ပါသည်။",
              "Connect across academic fields with current Myanmar students and researchers in China. All public topics are open to read without signing in.",
              "连接在华缅甸留学生与科研人员，按学科交流学习与科研经验；所有公开讨论无需注册即可免费阅读。",
            )[locale]}
          </p>
        </div>
        <div className="phase2-hero-actions">
          <a className="primary-button" href={catalogUrl(locale, { degree: "master", from: "community" })}>
            {tr("ဘွဲ့လွန်သင်တန်းများ ရှာရန်", "Explore graduate programs", "探索研究生课程")[locale]}
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      {/* Open Access / Optional Account Notice */}
      <section className="community-policy-card" aria-label={copy.openBadge[locale]}>
        <span className="icon-tile">
          <ShieldCheck size={22} aria-hidden="true" />
        </span>
        <div>
          <h3>{copy.openBadge[locale]}</h3>
          <p className="muted">{copy.open[locale]}</p>
        </div>
        <span className="badge">{copy.optionalAccount[locale]}</span>
      </section>

      {/* Field Circles Filter */}
      <section className="content-section" aria-labelledby="community-circles-title">
        <div className="section-heading-row">
          <h2 id="community-circles-title">
            {tr("ဘာသာရပ်အလိုက် ဆွေးနွေးခန်း နမူနာများ", "Academic Field Circles (Preview)", "学科交流圈（示例预览）")[locale]}
          </h2>
          <span className="result-count">{formatCatalogNumber(visibleTopics.length, locale)}</span>
        </div>

        <p className="sample-banner">{copy.sampleNote[locale]}</p>

        <div className="phase2-pill-row notices-filter-row" role="tablist" aria-label={copy.refine[locale]}>
          {fieldIds.map((fieldId) => (
            <button
              key={fieldId}
              type="button"
              role="tab"
              aria-selected={selectedField === fieldId}
              className={selectedField === fieldId ? "category-tab active" : "category-tab"}
              onClick={() => setSelectedField(fieldId)}
            >
              {communityFields[fieldId][locale]}
            </button>
          ))}
        </div>

        <div className="two-grid">
          {visibleTopics.map((topic) => (
            <article className="info-card phase2-card" key={topic.id}>
              <div className="program-card-badges">
                <span className="badge">{copy.sample[locale]}</span>
                <span className="badge funding-scholarship">{communityFields[topic.field][locale]}</span>
                <span className="badge funding-self">{topic.degreeTag[locale]}</span>
              </div>
              <h3>{topic.title[locale]}</h3>
              <p className="uni-card-location">
                <MapPin size={14} aria-hidden="true" />
                <span>{topic.city}</span>
              </p>
              <p>{topic.summary[locale]}</p>
              <a
                className="text-button"
                href={catalogUrl(locale, { by: "major", major: topic.searchMajor, from: "community" })}
              >
                <BookOpen size={14} aria-hidden="true" />
                {tr("သက်ဆိုင်ရာ မေဂျာသင်တန်းများ ကြည့်ရန်", "Browse related majors", "查看相关专业课程")[locale]}
                <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
