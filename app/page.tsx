import { redirect } from "next/navigation";
import { Homepage } from "../components/homepage";
import { catalogUrl, readLocale } from "../lib/catalog-links";

export default async function Page({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  if (params.results === "1" || params.q) {
    const legacyQuery = Object.fromEntries(Object.entries(params).filter(
      (entry): entry is [string, string] => entry[0] !== "results" && entry[0] !== "lang" && typeof entry[1] === "string",
    ));
    redirect(catalogUrl(readLocale(params.lang), legacyQuery));
  }
  return <Homepage searchParams={params} />;
}
