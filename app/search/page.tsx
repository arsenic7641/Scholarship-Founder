import { Homepage } from "../../components/homepage";

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  return <Homepage searchParams={await searchParams} showResults />;
}
