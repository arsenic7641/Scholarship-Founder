import type { Language } from "../data/catalog";

export type NavSectionId =
  | "home"
  | "universities"
  | "scholarships"
  | "guidance"
  | "resources"
  | "community"
  | "notices";

const basePaths: Record<NavSectionId, string> = {
  home: "/",
  universities: "/search",
  scholarships: "/scholarships",
  guidance: "/guidance",
  resources: "/resources",
  community: "/community",
  notices: "/notices",
};

export function routeWithLocale(path: string, locale: Language): string {
  if (locale === "my") return path;
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}lang=${locale}`;
}

export function navHref(id: NavSectionId, locale: Language): string {
  return routeWithLocale(basePaths[id], locale);
}
