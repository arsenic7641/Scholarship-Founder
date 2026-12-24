import { ArrowRight, Award, CheckCircle2, Compass, FileText, Wallet } from "lucide-react";
import { SiteShell } from "../../components/site-shell";
import { tr } from "../../data/catalog";
import { copy, navigation } from "../../data/content";
import { guidanceSteps } from "../../data/phase2-content";
import { catalogUrl, readLocale, type SearchParams } from "../../lib/catalog-links";
import { routeWithLocale } from "../../lib/site-routes";

export default async function GuidancePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const locale = readLocale((await searchParams).lang);

  return (
    <SiteShell locale={locale} active="guidance" breadcrumbLabel={navigation[3][1][locale]}>
      <div className="shell phase2-page">
        <header className="phase2-hero">
          <div className="phase2-hero-copy">
            <span className="badge verified">
              <Compass size={13} aria-hidden="true" /> {navigation[3][1][locale]}
            </span>
            <h1>
              {tr(
                "တရုတ်တက္ကသိုလ် လျှောက်ထားမှု လမ်းညွှန်အဆင့်ဆင့်",
                "Step-by-Step Application Guidance",
                "中国高校分步申请指南",
              )[locale]}
            </h1>
            <p className="muted">
              {tr(
                "မေဂျာရွေးချယ်ချိန်မှစ၍ စာရွက်စာတမ်းပြင်ဆင်ခြင်း၊ အွန်လိုင်းလျှောက်ထားခြင်းနှင့် ကျောင်းသားဗီဇာ (X1/X2) လျှောက်ထားခြင်းအထိ အဆင့် ၆ ဆင့်ကို စနစ်တကျ လေ့လာပါ။",
                "Follow a clear 6-stage roadmap from shortlisting universities to submitting online applications and preparing for your X1/X2 student visa.",
                "从选校定位、材料公证、网申提交到办理 X1/X2 签证的完整六步流程指南。",
              )[locale]}
            </p>
          </div>
          <div className="phase2-hero-actions">
            <a className="primary-button" href={catalogUrl(locale, {})}>
              {copy.allPrograms[locale]}
              <ArrowRight size={16} />
            </a>
            <a className="outline-button" href={routeWithLocale("/resources", locale)}>
              <FileText size={16} />
              {navigation[4][1][locale]}
            </a>
          </div>
        </header>

        {/* Pathway Comparison */}
        <section className="content-section" aria-labelledby="pathway-compare-title">
          <h2 id="pathway-compare-title">{copy.pathways[locale]}</h2>
          <div className="two-grid">
            <article className="info-card phase2-pathway-card burgundy-top">
              <div className="feature-card-head">
                <span className="icon-tile">
                  <Award size={20} aria-hidden="true" />
                </span>
                <span className="badge funding-scholarship">{copy.funded[locale]}</span>
              </div>
              <h3>{copy.funded[locale]}</h3>
              <p>{copy.fundedDescription[locale]}</p>
              <ul className="feature-bullets">
                <li>
                  <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                  <span>
                    {tr(
                      "CSC Type A / B, ပြည်နယ်နှင့် တက္ကသိုလ် ပညာသင်ဆုများကို လျှောက်ထားနိုင်သည်",
                      "Apply through CSC Type A/B, Provincial, or University scholarship tracks",
                      "可申请 CSC A/B 类、省政府及高校奖学金",
                    )[locale]}
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                  <span>
                    {tr(
                      "လျှောက်လွှာပိတ်ရက် စောတတ်သဖြင့် ကြိုတင်ပြင်ဆင်မှု အရေးကြီးသည်",
                      "Deadlines are typically earlier; prepare notarized documents well in advance",
                      "奖学金截止日期通常较早，需提前准备公证材料",
                    )[locale]}
                  </span>
                </li>
              </ul>
              <a className="text-button" href={routeWithLocale("/scholarships", locale)}>
                {navigation[2][1][locale]} <ArrowRight size={15} />
              </a>
            </article>

            <article className="info-card phase2-pathway-card jade-top">
              <div className="feature-card-head">
                <span className="icon-tile">
                  <Wallet size={20} aria-hidden="true" />
                </span>
                <span className="badge funding-self">{copy.paid[locale]}</span>
              </div>
              <h3>{copy.paid[locale]}</h3>
              <p>{copy.paidDescription[locale]}</p>
              <ul className="feature-bullets">
                <li>
                  <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                  <span>
                    {tr(
                      "မေဂျာနှင့် တက္ကသိုလ် ရွေးချယ်ခွင့် ပိုမိုကျယ်ပြန့်ပြီး ပိတ်ရက် ပိုနောက်ကျတတ်သည်",
                      "Wider choice of majors and universities with more flexible application windows",
                      "可选高校与专业范围更广，网申窗口通常更灵活",
                    )[locale]}
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                  <span>
                    {tr(
                      "Smart Search တွင် နှစ်စဉ်ကျောင်းလခ (Tuition) ဖြင့် စစ်ထုတ်နှိုင်းယှဉ်နိုင်သည်",
                      "Filter by annual tuition budget directly inside AALOKA Smart Search",
                      "可在智能搜索中直接按最高年学费预算筛选对比",
                    )[locale]}
                  </span>
                </li>
              </ul>
              <a className="text-button" href={catalogUrl(locale, { selfFunded: "true", from: "guidance" })}>
                {tr("ကိုယ်ပိုင်စရိတ် သင်တန်းများ ရှာရန်", "Browse self-funded programs", "浏览自费课程")[locale]}{" "}
                <ArrowRight size={15} />
              </a>
            </article>
          </div>
        </section>

        {/* 6-Step Application Roadmap */}
        <section className="content-section" aria-labelledby="roadmap-steps-title">
          <h2 id="roadmap-steps-title">
            {tr("လျှောက်ထားမှု အဆင့် ၆ ဆင့်", "6-Stage Application Roadmap", "六步申请流程图")[locale]}
          </h2>
          <div className="two-grid">
            {guidanceSteps.map(({ step, title, summary, checklist }) => (
              <article className="info-card phase2-step-card" key={step}>
                <div className="phase2-step-head">
                  <span className="phase2-step-number">{step}</span>
                  <h3>{title[locale]}</h3>
                </div>
                <p>{summary[locale]}</p>
                <ul className="feature-bullets">
                  {checklist.map((item) => (
                    <li key={item.en}>
                      <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                      <span>{item[locale]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
