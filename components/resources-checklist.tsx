"use client";

import { ArrowRight, CheckCircle2, FileText, RotateCcw, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { tr, type Language } from "../data/catalog";
import { copy, navigation } from "../data/content";
import { documentChecklistItems, resourceGuides } from "../data/phase2-content";
import { formatCatalogNumber } from "../lib/catalog-number";
import { routeWithLocale } from "../lib/site-routes";

const STORAGE_KEY = "aaloka-doc-checklist-v1";

export function ResourcesChecklist({ locale }: { locale: Language }) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCheckedIds(parsed.filter((v): v is string => typeof v === "string"));
      }
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, []);

  function toggleItem(id: string) {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }

  function resetChecklist() {
    setCheckedIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  const completed = checkedIds.length;
  const total = documentChecklistItems.length;
  const percent = Math.round((completed / total) * 100);

  return (
    <div className="shell phase2-page">
      <header className="phase2-hero">
        <div className="phase2-hero-copy">
          <span className="badge verified">
            <FileText size={13} aria-hidden="true" /> {navigation[4][1][locale]}
          </span>
          <h1>
            {tr(
              "လျှောက်လွှာ စာရွက်စာတမ်းနှင့် အထောက်အကူများ",
              "Application Resources & Document Checklist",
              "申请资料与材料准备清单",
            )[locale]}
          </h1>
          <p className="muted">
            {tr(
              "အကောင့်မလိုဘဲ သင့်စာရွက်စာတမ်း ပြင်ဆင်ပြီးစီးမှုကို ဤစာမျက်နှာတွင် တိုက်ရိုက် အမှန်ခြစ်မှတ်သားနိုင်ပြီး Study Plan, CV နှင့် အီးမေးလ်ပို့နည်း လမ်းညွှန်များကို လေ့လာနိုင်ပါသည်။",
              "Track your document readiness directly in your browser without an account, and use structured frameworks for Study Plans, CVs, and university inquiries.",
              "无需注册即可在浏览器中直接勾选跟踪材料准备进度，并参考学习计划书、简历与联系招生办模板。",
            )[locale]}
          </p>
        </div>
        <div className="phase2-hero-actions">
          <a className="primary-button" href={routeWithLocale("/guidance", locale)}>
            {navigation[3][1][locale]}
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      {/* Interactive Document Readiness Checklist */}
      <section className="content-section" aria-labelledby="doc-checklist-title">
        <div className="section-heading-row">
          <h2 id="doc-checklist-title">
            {tr("စာရွက်စာတမ်း ပြင်ဆင်မှု Checklist", "Interactive Document Checklist", "申请材料自查清单")[locale]}
          </h2>
          <div className="checklist-progress-meta">
            <span className="result-count">
              {formatCatalogNumber(completed, locale)} / {formatCatalogNumber(total, locale)} ({formatCatalogNumber(percent, locale)}%)
            </span>
            {completed > 0 && (
              <button type="button" className="text-button" onClick={resetChecklist}>
                <RotateCcw size={14} aria-hidden="true" />
                {tr("ပြန်စရန်", "Reset", "重置")[locale]}
              </button>
            )}
          </div>
        </div>

        <div className="checklist-progress-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div className="checklist-progress-fill" style={{ width: `${percent}%` }} />
        </div>

        <p className="checklist-local-note">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>
            {tr(
              "အကောင့်မလိုဘဲ သင့်စက် (Browser) ထဲတွင် အလိုအလျောက် သိမ်းဆည်းပေးပါသည်။",
              "Saved locally in your browser — no account required.",
              "进度自动保存于本地浏览器，无需登录账号。",
            )[locale]}
          </span>
        </p>

        <div className="two-grid">
          {documentChecklistItems.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <label key={item.id} className={isChecked ? "info-card checklist-card checked" : "info-card checklist-card"}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                />
                <div className="checklist-card-body">
                  <div className="checklist-card-top">
                    <strong>{item.title[locale]}</strong>
                    <span className={isChecked ? "badge verified" : "badge"}>{item.requiredFor[locale]}</span>
                  </div>
                  <p>{item.note[locale]}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Writing & Outreach Frameworks */}
      <section className="content-section" aria-labelledby="resource-guides-title">
        <div className="section-heading-row">
          <h2 id="resource-guides-title">
            {tr("Study Plan, CV နှင့် ဆက်သွယ်ရေး လမ်းညွှန်များ", "Templates & Writing Guides", "文书模板与写作指南")[locale]}
          </h2>
          <span className="badge">{copy.sample[locale]}</span>
        </div>

        <div className="card-grid">
          {resourceGuides.map((guide) => (
            <article className="info-card phase2-card" key={guide.id}>
              <span className="badge">{guide.badge[locale]}</span>
              <h3>{guide.title[locale]}</h3>
              <p>{guide.summary[locale]}</p>
              <ul className="feature-bullets">
                {guide.points.map((point) => (
                  <li key={point.en}>
                    <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                    <span>{point[locale]}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
