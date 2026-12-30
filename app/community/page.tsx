import { CommunityHub } from "../../components/community-hub";
import { SiteShell } from "../../components/site-shell";
import { navigation } from "../../data/content";
import { readLocale, type SearchParams } from "../../lib/catalog-links";

export default async function CommunityPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const locale = readLocale((await searchParams).lang);

  return (
    <SiteShell locale={locale} active="community" breadcrumbLabel={navigation[5][1][locale]}>
      <CommunityHub locale={locale} />
    </SiteShell>
  );
}
