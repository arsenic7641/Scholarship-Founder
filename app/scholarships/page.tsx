import { ScholarshipsExplorer } from "../../components/scholarships-explorer";
import { SiteShell } from "../../components/site-shell";
import { navigation } from "../../data/content";
import { readLocale, type SearchParams } from "../../lib/catalog-links";

export default async function ScholarshipsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const locale = readLocale((await searchParams).lang);

  return (
    <SiteShell locale={locale} active="scholarships" breadcrumbLabel={navigation[2][1][locale]}>
      <ScholarshipsExplorer locale={locale} />
    </SiteShell>
  );
}
