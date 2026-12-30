import { NoticesBoard } from "../../components/notices-board";
import { SiteShell } from "../../components/site-shell";
import { navigation } from "../../data/content";
import { readLocale, type SearchParams } from "../../lib/catalog-links";

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const locale = readLocale((await searchParams).lang);

  return (
    <SiteShell locale={locale} active="notices" breadcrumbLabel={navigation[6][1][locale]}>
      <NoticesBoard locale={locale} />
    </SiteShell>
  );
}
