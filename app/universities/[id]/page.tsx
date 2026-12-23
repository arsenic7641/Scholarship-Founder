import { notFound } from "next/navigation";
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

  return <UniversityProfilePage id={id} initialSearch={initialSearch.toString()} />;
}
