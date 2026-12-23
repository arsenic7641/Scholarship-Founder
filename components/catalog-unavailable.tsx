import { tr, type Language } from "../data/catalog";

const message = tr(
  "တက္ကသိုလ်စာရင်းကို အခု ဖွင့်မရသေးပါဘူး။ ခဏနေမှ ပြန်စမ်းကြည့်ပါ။",
  "The catalog is temporarily unavailable. Please try again shortly.",
  "暂时无法加载院校目录，请稍后重试。",
);

export function CatalogUnavailable({ locale }: { locale: Language }) {
  return <main className="shell"><p role="alert">{message[locale]}</p></main>;
}
