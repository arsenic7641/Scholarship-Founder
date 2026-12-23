import { cities, tr, universities, type Translation } from "../../data/catalog";
import { catalogPhotos, photoCreditsLabel, type CatalogPhotoId } from "../../data/catalog-photos";
import { readLocale, type SearchParams } from "../../lib/catalog-links";

export default async function PhotoCredits({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const locale = readLocale((await searchParams).lang);
  const places: Record<string, Translation> = { ...cities, ...Object.fromEntries(Object.entries(universities).map(([id, school]) => [id, school.name])) };
  const photoIds = Object.keys(catalogPhotos) as CatalogPhotoId[];

  return (
    <main className="shell university-results-page" lang={locale === "zh" ? "zh-Hans" : locale}>
      <a className="text-button" href={locale === "my" ? "/" : `/?lang=${locale}`}>{tr("ပင်မစာမျက်နှာ", "Homepage", "首页")[locale]}</a>
      <section className="content-section photo-credits">
        <h1>{photoCreditsLabel[locale]}</h1>
        <p className="muted">{tr("ဓာတ်ပုံများကို ကတ်အရွယ်အစားအလိုက် ချုံ့ထားပါသည်။", "Photographs are resized and cropped to fit the cards.", "照片已缩放并裁剪以适应卡片。")[locale]}</p>
        <ul className="photo-credit-list">
          {photoIds.map((id) => {
            const { source, artist, license, licenseUrl } = catalogPhotos[id];
            return (
              <li key={id}>
                <a className="text-button" href={source}>{places[id][locale]}</a>
                <span> · {artist} · {licenseUrl ? <a className="catalog-link" href={licenseUrl}>{license}</a> : license}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
