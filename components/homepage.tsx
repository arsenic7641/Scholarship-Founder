import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  GraduationCap,
  Landmark,
  MapPin,
  Megaphone,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";
import { cities, degrees, tr, universities } from "../data/catalog";
import { photoCreditsLabel } from "../data/catalog-photos";
import { copy, guideItems, navigation, noticeItems, scholarshipItems } from "../data/content";
import { isUniversityProfileId, universityProfileUrl, universityProfiles } from "../data/university-profiles";
import { catalogUrl, readLocale, type SearchParams } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import {
  getCityUniversityCount,
  getUniversityDegrees,
  type UniversityId,
} from "../lib/search";
import { CatalogPhoto } from "./catalog-photo";
import { CatalogResults } from "./catalog-results";
import { LanguagePicker } from "./language-picker";
import { SearchPanel } from "./search-panel";
import { UniversityEmblem } from "./university-emblem";

const featuredCities = ["beijing", "shanghai", "wuhan", "hangzhou", "kunming"] as const satisfies readonly (keyof typeof cities)[];
const featuredSchools = new Set<UniversityId>(["hust", "whu", "tsinghua", "fudan", "zhejiang", "yunnan"]);

function Brand({ href }: { href: string }) {
  return (
    <a className="brand" href={href} aria-label="AALOKA">
      <span className="brand-mark"><GraduationCap size={24} /></span>
      <span>AALOKA<small>အာလောက</small></span>
    </a>
  );
}

function Section({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="content-section" id={id}>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const guideIcons = {
  guidance: Compass,
  resources: FileText,
  community: Users,
} as const;

export function Homepage({ searchParams = {}, showResults = false }: { searchParams?: SearchParams; showResults?: boolean }) {
  const locale = readLocale(searchParams.lang);
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const homepageLink = (id: string) =>
    showResults ? `/${locale === "my" ? "" : `?lang=${locale}`}#${id}` : `#${id}`;

  const schools = (Object.keys(universities) as UniversityId[]).map((id) => {
    const university = universities[id];
    const profileId = isUniversityProfileId(id) ? id : undefined;
    const profile = profileId ? universityProfiles[profileId] : undefined;
    return {
      id,
      cityId: university.city,
      names: [...Object.values(university.name), "acronym" in university ? university.acronym : ""],
      name: profileId
        ? `${university.name[locale === "zh" ? "zh" : "en"]} (${universities[profileId].acronym})`
        : university.name[locale],
      city: cities[university.city][locale],
      href: profileId ? universityProfileUrl(profileId, locale) : catalogUrl(locale, { by: "university", university: id }),
      emblem: profile?.emblem,
      cropWordmark: profile?.cropWordmark,
      degrees: getUniversityDegrees(id),
    };
  });

  return (
    <>
      <a className="skip-link" href="#main">
        {tr("အဓိက အကြောင်းအရာသို့", "Skip to content", "跳到主要内容")[locale]}
      </a>
      <header className="site-header" id="home">
        <div className="shell header-inner">
          <Brand href={homepageLink("home")} />
          <nav aria-label={navigation[0][1][locale]} className="main-nav">
            {navigation.map(([id, label]) => (
              <a key={id} href={homepageLink(id)}>
                {label[locale]}
              </a>
            ))}
          </nav>
          <div className="header-controls">
            <LanguagePicker locale={locale} />
          </div>
        </div>
      </header>
      <main id="main">
        {!showResults && (
          <section className="hero" aria-labelledby="hero-title">
            <div className="shell hero-content">
              <p className="eyebrow">
                <span />
                {copy.audience[locale]}
              </p>
              <h1 id="hero-title">
                {copy.title[locale]}
                <br />
                <strong>{copy.accent[locale]}</strong>
              </h1>
              <p className="hero-description">{copy.intro[locale]}</p>
              <div className="hero-actions">
                <a href="#search" className="hero-link">
                  {copy.allPrograms[locale]}
                  <ArrowDown size={17} />
                </a>
                <span className="hero-open-badge">
                  <ShieldCheck size={16} aria-hidden="true" />
                  {copy.openBadge[locale]}
                </span>
              </div>
            </div>
          </section>
        )}
        <div className={showResults ? "shell university-results-page" : "shell"}>
          <SearchPanel
            locale={locale}
            query={query}
            params={searchParams}
            schools={schools}
            showQuickFiltersToggle={!showResults}
          />
          {showResults ? (
            <CatalogResults locale={locale} params={searchParams} query={query} />
          ) : (
            <>
              <Section
                id="cities"
                title={copy.cities[locale]}
                action={
                  <a className="text-button" href={catalogUrl(locale, { by: "city" })}>
                    {copy.allPrograms[locale]} <ArrowRight size={15} />
                  </a>
                }
              >
                <div className="city-grid">
                  {featuredCities.map((city) => {
                    const count = getCityUniversityCount(city);
                    return (
                      <a
                        className="browse-card city-card"
                        key={city}
                        href={catalogUrl(locale, { by: "city", city })}
                      >
                        <CatalogPhoto id={city} sizes="(max-width: 540px) 50vw, 240px" />
                        <span className="city-card-label">
                          <MapPin size={16} />
                          <span className="city-card-text">
                            <strong>{cities[city][locale]}</strong>
                            <small>
                              {formatCatalogNumber(count, locale)} {copy.universitiesUnit[locale]}
                            </small>
                          </span>
                          <ArrowRight size={16} className="card-arrow" />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </Section>

              <Section
                id="universities"
                title={copy.featured[locale]}
                action={
                  <a className="text-button" href={catalogUrl(locale, {})}>
                    {copy.allPrograms[locale]} <ArrowRight size={15} />
                  </a>
                }
              >
                <div className="three-grid">
                  {schools
                    .filter((school) => featuredSchools.has(school.id))
                    .map((school) => (
                      <a className="university-card" key={school.id} href={school.href}>
                        <CatalogPhoto id={school.id} sizes="(max-width: 800px) 50vw, 360px" />
                        <span className="university-card-content">
                          <span className="university-card-title">
                            {school.emblem ? (
                              <UniversityEmblem src={school.emblem} size={34} cropWordmark={school.cropWordmark} />
                            ) : (
                              <Landmark size={18} aria-hidden="true" />
                            )}
                            <strong>{universities[school.id].name[locale]}</strong>
                          </span>
                          <small>
                            <MapPin size={14} />
                            {school.city}
                          </small>
                          {school.degrees.length > 0 && (
                            <span className="degree-pill-row">
                              {school.degrees.map((deg) => (
                                <span key={deg} className="degree-pill static">
                                  {degrees[deg][locale]}
                                </span>
                              ))}
                            </span>
                          )}
                          <span className="card-action">
                            {copy.explore[locale]}
                            <ArrowRight size={15} />
                          </span>
                        </span>
                      </a>
                    ))}
                </div>
              </Section>

              <Section id="pathways" title={copy.pathways[locale]}>
                <div className="two-grid">
                  <a className="pathway burgundy" href={catalogUrl(locale, { scholarship: "true" })}>
                    <span className="path-icon"><Award size={25} /></span>
                    <span>
                      <strong>{copy.funded[locale]}</strong>
                      <small>{copy.fundedDescription[locale]}</small>
                    </span>
                    <ArrowRight size={20} className="card-arrow" />
                  </a>
                  <a className="pathway jade" href={catalogUrl(locale, { selfFunded: "true" })}>
                    <span className="path-icon"><Wallet size={24} /></span>
                    <span>
                      <strong>{copy.paid[locale]}</strong>
                      <small>{copy.paidDescription[locale]}</small>
                    </span>
                    <ArrowRight size={20} className="card-arrow" />
                  </a>
                </div>
              </Section>

              <div className="two-grid updates-grid">
                <Section
                  id="scholarships"
                  title={copy.latest[locale]}
                  action={
                    <a className="text-button" href={catalogUrl(locale, { scholarship: "true" })}>
                      {copy.explore[locale]} <ArrowRight size={15} />
                    </a>
                  }
                >
                  {scholarshipItems.map(({ target, tag, sample, title, description }) => (
                    <article className="info-card update-card" key={target}>
                      <Award size={20} className="accent-icon" />
                      <div>
                        <span className={sample ? "badge" : "badge verified"}>{tag[locale]}</span>
                        <h3>{title[locale]}</h3>
                        <p>{description[locale]}</p>
                        <a
                          className="text-button"
                          href={catalogUrl(locale, { by: "university", university: target, scholarship: "true" })}
                        >
                          {copy.explore[locale]} <ArrowRight size={15} />
                        </a>
                      </div>
                    </article>
                  ))}
                </Section>

                <Section id="notices" title={navigation[6][1][locale]}>
                  {noticeItems.map(({ date, title, description }) => (
                    <article className="info-card update-card" key={title.en}>
                      <Megaphone size={20} className="accent-icon" />
                      <div>
                        <span className="badge">{date[locale]}</span>
                        <h3>{title[locale]}</h3>
                        <p>{description[locale]}</p>
                      </div>
                    </article>
                  ))}
                  <p className="sample-banner">{copy.sampleNote[locale]}</p>
                </Section>
              </div>

              <div className="guide-grid">
                {guideItems.map(({ id, badge, title, description, bullets, ctaHref, ctaLabel }) => {
                  const Icon = guideIcons[id as keyof typeof guideIcons] ?? BookOpen;
                  const localizedCta =
                    locale === "my"
                      ? ctaHref
                      : ctaHref.includes("?")
                        ? `${ctaHref}&lang=${locale}`
                        : `${ctaHref}?lang=${locale}`;
                  return (
                    <section id={id} className="info-card feature-card" key={id}>
                      <div className="feature-card-head">
                        <span className="icon-tile"><Icon size={20} aria-hidden="true" /></span>
                        <span className="badge">{badge[locale]}</span>
                      </div>
                      <h2>{title[locale]}</h2>
                      <p>{description[locale]}</p>
                      <ul className="feature-bullets">
                        {bullets.map((bullet) => (
                          <li key={bullet.en}>
                            <CheckCircle2 size={15} className="accent-icon" aria-hidden="true" />
                            <span>{bullet[locale]}</span>
                          </li>
                        ))}
                      </ul>
                      <a className="text-button" href={localizedCta}>
                        {ctaLabel[locale]} <ArrowRight size={15} />
                      </a>
                    </section>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
      <footer>
        <div className="shell footer-inner">
          <div className="footer-brand-col">
            <Brand href={homepageLink("home")} />
            <p>{copy.open[locale]}</p>
          </div>
          <nav aria-label={tr("အောက်ခြေ လင့်ခ်များ", "Footer links", "页脚导航")[locale]}>
            {navigation.map(([id, label]) => (
              <a key={id} href={homepageLink(id)}>
                {label[locale]}
              </a>
            ))}
            <a href={locale === "my" ? "/photo-credits" : `/photo-credits?lang=${locale}`}>
              {photoCreditsLabel[locale]}
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
