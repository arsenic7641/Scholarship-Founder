import type { Language } from "../data/catalog";

const myanmarDigits = "၀၁၂၃၄၅၆၇၈၉";

/** Use the same catalog digits and grouping on the server and in the browser. */
export function formatCatalogNumber(value: number, locale: Language, group = true) {
  const digits = String(value);
  const formatted = group ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : digits;
  return locale === "my" ? formatted.replace(/[0-9]/g, (digit) => myanmarDigits[Number(digit)]) : formatted;
}
