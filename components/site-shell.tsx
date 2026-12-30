import { ChevronRight, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { tr, type Language } from "../data/catalog";
import { photoCreditsLabel } from "../data/catalog-photos";
import { copy, navigation } from "../data/content";
import { navHref, routeWithLocale, type NavSectionId } from "../lib/site-routes";
import { LanguagePicker } from "./language-picker";

export function Brand({ href }: { href: string }) {
  return (
    <a className="brand" href={href} aria-label="AALOKA">
      <span className="brand-mark">
        <GraduationCap size={24} />
      </span>
      <span>
        AALOKA<small>အာလောက</small>
      </span>
    </a>
  );
}

export function SiteShell({
  locale,
  active,
  breadcrumbLabel,
  children,
}: {
  locale: Language;
  active: NavSectionId;
  breadcrumbLabel?: string;
  children: ReactNode;
}) {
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
                aria-current={active === id ? "page" : undefined}
                className={active === id ? "nav-active" : undefined}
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
      <main id="main" lang={locale === "zh" ? "zh-Hans" : locale}>
        {breadcrumbLabel && (
          <div className="shell page-breadcrumb-wrap">
            <nav className="page-breadcrumb" aria-label={tr("လမ်းကြောင်း", "Breadcrumb", "面包屑导航")[locale]}>
              <a href={navHref("home", locale)}>{navigation[0][1][locale]}</a>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{breadcrumbLabel}</span>
            </nav>
          </div>
        )}
        {children}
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
            <a href={routeWithLocale("/photo-credits", locale)}>{photoCreditsLabel[locale]}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
