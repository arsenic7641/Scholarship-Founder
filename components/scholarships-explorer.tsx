"use client";

import { ArrowRight, ArrowUpRight, Award, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { degrees, tr, type Language } from "../data/catalog";
import { copy } from "../data/content";
import {
  scholarshipCategoryLabels,
  scholarshipCoverageLabels,
  scholarshipGuides,
  type ScholarshipCategory,
  type ScholarshipCoverage,
} from "../data/phase2-content";
import { universityProfileUrl } from "../data/university-profiles";
import { whuPrograms } from "../data/whu-programs";
import { catalogUrl } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";

const categories: ("all" | ScholarshipCategory)[] = ["all", "csc", "provincial", "university"];
const coverages: ("all" | ScholarshipCoverage)[] = ["all", "full", "partial"];
const degreeFilterOptions = ["all", "bachelor", "master", "doctorate"] as const;

export function ScholarshipsExplorer({ locale }: { locale: Language }) {
  const [category, setCategory] = useState<"all" | ScholarshipCategory>("all");
  const [coverage, setCoverage] = useState<"all" | ScholarshipCoverage>("all");
  const [degree, setDegree] = useState<(typeof degreeFilterOptions)[number]>("all");

  const verifiedTracks = whuPrograms.filter((program) => Boolean(program.admissionTrack));

  const filteredGuides = scholarshipGuides.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (coverage !== "all" && item.coverage !== coverage) return false;
    if (degree !== "all" && !item.degrees.includes(degree)) return false;
    return true;
  });

  return (
    <div className="shell phase2-page">
      <header className="phase2-hero">
        <div className="phase2-hero-copy">
          <span className="badge verified">
            <Award size={13} aria-hidden="true" />{" "}
            {tr("ပညာသင်ဆု လမ်းညွှန်", "Scholarship Information", "奖学金信息")[locale]}
          </span>
          <h1>
            {tr(
              "တရုတ်နိုင်ငံ ပညာသင်ဆု လမ်းကြောင်းများ",
              "Scholarship Pathways in China",
              "中国留学奖学金途径",
            )[locale]}
          </h1>
          <p className="muted">
            {tr(
              "CSC တရုတ်အစိုးရ ပညာသင်ဆု၊ ပြည်နယ်အစိုးရနှင့် တက္ကသိုလ်ကိုယ်ပိုင် ပညာသင်ဆုများကို နှိုင်းယှဉ်လေ့လာပြီး Smart Search တွင် သက်ဆိုင်ရာသင်တန်းများကို တိုက်ရိုက်ရှာဖွေနိုင်ပါသည်။",
              "Compare Chinese Government (CSC), Provincial, and University scholarship routes, inspect verified 2027 tracks, and jump directly into filtered Smart Search results.",
              "对比中国政府（CSC）、省市政府及高校奖学金途径，查看 2027 年已核实项目，并一键进入智能搜索筛选课程。",
            )[locale]}
          </p>
        </div>
        <div className="phase2-hero-actions">
          <a className="primary-button" href={catalogUrl(locale, { scholarship: "true", from: "scholarships" })}>
            {tr("ပညာသင်ဆုရ သင်တန်းများ ရှာရန်", "Search scholarship programs", "搜索奖学金课程")[locale]}
            <ArrowRight size={16} />
          </a>
          <a className="outline-button" href={catalogUrl(locale, { selfFunded: "true", from: "scholarships" })}>
            {copy.paid[locale]}
          </a>
        </div>
      </header>

      {/* Verified 2027 Official Scholarship Tracks */}
      <section className="content-section" aria-labelledby="verified-scholarships-title">
        <div className="section-heading-row">
          <h2 id="verified-scholarships-title">
            {tr(
              "အတည်ပြုပြီးသား ၂၀၂၇ ပညာသင်ဆု ဝင်ခွင့်လမ်းကြောင်းများ",
              "Verified 2027 Scholarship Tracks",
              "已核实 2027 奖学金招生项目",
            )[locale]}
          </h2>
          <span className="badge verified">
            <ShieldCheck size={13} aria-hidden="true" /> {copy.verifiedLabel[locale]}
          </span>
        </div>
        <div className="card-grid">
          {verifiedTracks.map((program) => (
            <article className="info-card phase2-card" key={`${program.name.en}-${program.degree}`}>
              <div className="program-card-badges">
                <span className="badge verified">{copy.verifiedLabel[locale]}</span>
                <span className="badge funding-scholarship">{degrees[program.degree][locale]}</span>
              </div>
              <h3>{program.name[locale === "zh" ? "zh" : "en"]}</h3>
              <p className="phase2-school-name">Wuhan University (WHU) · Wuhan, Hubei</p>
              {program.admissionTrack && <p className="phase2-track-pill">{program.admissionTrack[locale]}</p>}
              {program.years && (
                <p className="muted">
                  {copy.duration[locale]}: {formatCatalogNumber(program.years, locale)} {copy.year[locale]} · 2027
                </p>
              )}
              <div className="program-sources">
                <a
                  className="text-button"
                  href={`${universityProfileUrl("whu", locale, {
                    degree: program.degree,
                    language: program.language,
                    year: program.year,
                    major: program.name.en,
                  })}#profile-programs`}
                >
                  {copy.viewDetails[locale]}
                </a>
                <a className="text-button" href={program.source} target="_blank" rel="noreferrer">
                  {tr("တရားဝင်ရင်းမြစ်", "Official notice", "官方公告")[locale]}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Scholarship Types Explorer */}
      <section className="content-section" aria-labelledby="scholarship-types-title">
        <div className="section-heading-row">
          <h2 id="scholarship-types-title">
            {tr(
              "အဓိက ပညာသင်ဆု အမျိုးအစားများ (လမ်းညွှန်)",
              "Major Scholarship Types (Overview Guide)",
              "主要奖学金类型（概览指南）",
            )[locale]}
          </h2>
          <span className="result-count">{formatCatalogNumber(filteredGuides.length, locale)}</span>
        </div>

        <p className="sample-banner">{copy.sampleNote[locale]}</p>

        <div className="phase2-filter-bar" role="region" aria-label={copy.refine[locale]}>
          <div className="phase2-filter-group">
            <span className="phase2-filter-label">
              {tr("အမျိုးအစား", "Category", "类型")[locale]}
            </span>
            <div className="phase2-pill-row">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={category === cat ? "starter-chip active" : "starter-chip"}
                  onClick={() => setCategory(cat)}
                >
                  {scholarshipCategoryLabels[cat][locale]}
                </button>
              ))}
            </div>
          </div>

          <div className="phase2-filter-group">
            <span className="phase2-filter-label">
              {tr("ပံ့ပိုးမှုပုံစံ", "Coverage", "资助范围")[locale]}
            </span>
            <div className="phase2-pill-row">
              {coverages.map((cov) => (
                <button
                  key={cov}
                  type="button"
                  className={coverage === cov ? "starter-chip active" : "starter-chip"}
                  onClick={() => setCoverage(cov)}
                >
                  {scholarshipCoverageLabels[cov][locale]}
                </button>
              ))}
            </div>
          </div>

          <div className="phase2-filter-group">
            <span className="phase2-filter-label">
              {tr("ဘွဲ့အဆင့်", "Degree", "学位")[locale]}
            </span>
            <div className="phase2-pill-row">
              {degreeFilterOptions.map((deg) => (
                <button
                  key={deg}
                  type="button"
                  className={degree === deg ? "starter-chip active" : "starter-chip"}
                  onClick={() => setDegree(deg)}
                >
                  {deg === "all" ? copy.any[locale] : degrees[deg][locale]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredGuides.length === 0 ? (
          <div className="empty-results-card">
            <p>{copy.noResults[locale]}</p>
          </div>
        ) : (
          <div className="two-grid">
            {filteredGuides.map((item) => (
              <article className="info-card phase2-card" key={item.id}>
                <div className="program-card-badges">
                  <span className="badge">{copy.sample[locale]}</span>
                  <span className="badge funding-scholarship">
                    {scholarshipCategoryLabels[item.category][locale]}
                  </span>
                  <span className="badge funding-self">
                    {scholarshipCoverageLabels[item.coverage][locale]}
                  </span>
                </div>
                <h3>{item.title[locale]}</h3>
                <p className="phase2-subtitle">{item.subtitle[locale]}</p>
                <p>{item.description[locale]}</p>
                <ul className="feature-bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet.en}>
                      <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                      <span>{bullet[locale]}</span>
                    </li>
                  ))}
                </ul>
                <div className="program-degree-row">
                  <span className="program-degree-label">
                    <GraduationCap size={14} aria-hidden="true" />
                    {copy.availableDegrees[locale]}:
                  </span>
                  <div className="degree-pill-row">
                    {item.degrees.map((deg) => (
                      <a
                        key={deg}
                        className="degree-pill"
                        href={catalogUrl(locale, { ...item.searchParams, degree: deg, from: "scholarships" })}
                      >
                        {degrees[deg][locale]}
                      </a>
                    ))}
                  </div>
                </div>
                <a className="text-button" href={catalogUrl(locale, { ...item.searchParams, from: "scholarships" })}>
                  {tr("သက်ဆိုင်ရာ သင်တန်းများ ရှာရန်", "Browse matching programs", "浏览相关课程")[locale]}{" "}
                  <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
