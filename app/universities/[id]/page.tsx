import { notFound } from "next/navigation";
import { loadCatalog } from "../../../lib/aaloka";
import { readLocale } from "../../../lib/catalog-links";
import { CatalogUnavailable } from "../../../components/catalog-unavailable";
import { UniversityProfilePage } from "../../../components/university-profile-page";
import { isUniversityProfileId } from "../../../data/university-profiles";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  if (!isUniversityProfileId(id)) notFound();

  const initialSearch = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") initialSearch.set(key, value);
  }

  const data = await loadCatalog().catch(() => null);
  if (!data) return <CatalogUnavailable locale={readLocale(initialSearch.get("lang") ?? undefined)} />;
  const programs = data.index.catalog.get(id);
  if (!programs) notFound();
  return (
    <UniversityProfilePage
      id={id}
      initialSearch={initialSearch.toString()}
      publishedPrograms={data.source === "backend" ? programs : undefined}
    />
  );
}
