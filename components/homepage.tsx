import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileText,
  GraduationCap,
  MapPin,
  Megaphone,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";
import { cities, tr, universities } from "../data/catalog";
import { photoCreditsLabel } from "../data/catalog-photos";
import { copy, guideItems, navigation } from "../data/content";
import { loadCatalog, loadNotices, loadScholarships } from "../lib/aaloka";
import { CatalogUnavailable } from "./catalog-unavailable";
import { isUniversityProfileId, universityProfileUrl, universityProfiles } from "../data/university-profiles";
import { catalogUrl, readLocale, type SearchParams } from "../lib/catalog-links";
import { formatCatalogNumber } from "../lib/catalog-number";
import {
  getCityUniversityCount,
  type UniversityId,
} from "../lib/search";
import { navHref, routeWithLocale, type NavSectionId } from "../lib/site-routes";
import { CatalogPhoto } from "./catalog-photo";
import { CatalogResults } from "./catalog-results";
import { LanguagePicker } from "./language-picker";
import { SearchPanel } from "./search-panel";
import { UniversityCard } from "./university-card";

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

const validFromNavs = new Set<NavSectionId>(["universities", "scholarships", "guidance", "resources", "community", "notices"]);

export async function Homepage({ searchParams = {}, showResults = false }: { searchParams?: SearchParams; showResults?: boolean }) {
  const locale = readLocale(searchParams.lang);
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const fromParam = typeof searchParams.from === "string" && validFromNavs.has(searchParams.from as NavSectionId)
    ? (searchParams.from as NavSectionId)
    : undefined;
  const activeNav: NavSectionId = showResults ? (fromParam ?? "universities") : "home";
  const fromNavEntry = fromParam ? navigation.find(([id]) => id === fromParam) : undefined;

  const result = await Promise.all([
    loadCatalog(), showResults ? [] : loadScholarships(), showResults ? [] : loadNotices(),
  ]).catch(() => null);
  if (!result) return <CatalogUnavailable locale={locale} />;
  const [{ index, source }, scholarshipItems, noticeItems] = result;
  const pending = tr("ထုတ်ပြန်ထားတဲ့ အချက်အလက် မရှိသေးပါဘူး။", "No published entries yet.", "暂无已发布的信息。")[locale];
  const schools = index.universityIds.map((id) => {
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
      emblem: university.emblem ?? profile?.emblem,
      cropWordmark: ("cropWordmark" in university ? university.cropWordmark : undefined) ?? profile?.cropWordmark,
    };
  });

  const featured = schools.filter((school) => featuredSchools.has(school.id));
  return (
    <>
      <a className="skip-link" href="#main">
        {tr("အဓိက အကြောင်းအရာသို့", "Skip to content", "跳到主要内容")[locale]}
      </a>
      <header className="site-header" id="home">
        <div className="shell header-inner">
          <Brand href={navHref("home", locale)} />
          <nav aria-label={navigation[0][1][locale]} className="main-nav">
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={navHref(id, locale)}
                aria-current={activeNav === id ? "page" : undefined}
                className={activeNav === id ? "nav-active" : undefined}
              >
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
          {showResults && (
            <nav className="page-breadcrumb search-page-breadcrumb" aria-label={tr("လမ်းကြောင်း", "Breadcrumb", "面包屑导航")[locale]}>
              <a href={navHref("home", locale)}>{navigation[0][1][locale]}</a>
              {fromNavEntry && (
                <>
                  <ChevronRight size={14} aria-hidden="true" />
                  <a href={navHref(fromNavEntry[0], locale)}>{fromNavEntry[1][locale]}</a>
                </>
              )}
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{copy.results[locale]}</span>
            </nav>
          )}
          <SearchPanel
            locale={locale}
            query={query}
            params={searchParams}
            schools={schools}
            showQuickFiltersToggle={!showResults}
          />
          {showResults ? (
            <CatalogResults index={index} locale={locale} params={searchParams} query={query} />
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
                {!schools.length && <p className="muted">{pending}</p>}
                <div className="city-grid">
                  {featuredCities.map((city) => {
                    const count = getCityUniversityCount(city, index);
                    if (!count) return null;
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
                {!featured.length && <p className="muted">{pending}</p>}
                <div className="three-grid">
                  {featured.map((school) => (
                    <UniversityCard index={index} key={school.id} universityId={school.id} locale={locale} />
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
                    <a className="text-button" href={navHref("scholarships", locale)}>
                      {copy.explore[locale]} <ArrowRight size={15} />
                    </a>
                  }
                >
                  {!scholarshipItems.length && <p className="muted">{pending}</p>}
                  {scholarshipItems.map(({ id, target, url, tag, sample, title, description }) => (
                    <article className="info-card update-card" key={id}>
                      <Award size={20} className="accent-icon" />
                      <div>
                        <span className={sample ? "badge" : "badge verified"}>{tag[locale]}</span>
                        <h3>{title[locale]}</h3>
                        <p>{description[locale]}</p>
                        <a
                          className="text-button"
                          href={url ?? catalogUrl(locale, { by: "university", university: target ?? "", scholarship: "true" })}
                        >
                          {copy.explore[locale]} <ArrowRight size={15} />
                        </a>
                      </div>
                    </article>
                  ))}
                </Section>

                <Section
                  id="notices"
                  title={navigation[6][1][locale]}
                  action={
                    <a className="text-button" href={navHref("notices", locale)}>
                      {copy.explore[locale]} <ArrowRight size={15} />
                    </a>
                  }
                >
                  {!noticeItems.length && <p className="muted">{pending}</p>}
                  {noticeItems.map(({ id, date, title, description, url }) => (
                    <article className="info-card update-card" key={id}>
                      <Megaphone size={20} className="accent-icon" />
                      <div>
                        <span className="badge">{date[locale]}</span>
                        <h3>{url ? <a href={url}>{title[locale]}</a> : title[locale]}</h3>
                        <p>{description[locale]}</p>
                      </div>
                    </article>
                  ))}
                  {source === "preview" && <p className="sample-banner">{copy.sampleNote[locale]}</p>}
                </Section>
              </div>

              <div className="guide-grid">
                {guideItems.map(({ id, badge, title, description, bullets, ctaLabel }) => {
                  const Icon = guideIcons[id as keyof typeof guideIcons] ?? BookOpen;
                  const pageHref =
                    id === "guidance" || id === "resources" || id === "community"
                      ? navHref(id, locale)
                      : routeWithLocale("/search", locale);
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
                      <a className="text-button" href={pageHref}>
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
            <Brand href={navHref("home", locale)} />
            <p>{copy.open[locale]}</p>
          </div>
          <nav aria-label={tr("အောက်ခြေ လင့်ခ်များ", "Footer links", "页脚导航")[locale]}>
            {navigation.map(([id, label]) => (
              <a key={id} href={navHref(id, locale)}>
                {label[locale]}
              </a>
            ))}
            <a href={routeWithLocale("/photo-credits", locale)}>
              {photoCreditsLabel[locale]}
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
