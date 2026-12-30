import { ResourcesChecklist } from "../../components/resources-checklist";
import { SiteShell } from "../../components/site-shell";
import { navigation } from "../../data/content";
import { readLocale, type SearchParams } from "../../lib/catalog-links";

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const locale = readLocale((await searchParams).lang);

  return (
    <SiteShell locale={locale} active="resources" breadcrumbLabel={navigation[4][1][locale]}>
      <ResourcesChecklist locale={locale} />
    </SiteShell>
  );
}
