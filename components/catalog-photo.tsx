import Image from "next/image";
import { catalogPhotos, type CatalogPhotoId } from "../data/catalog-photos";

export function CatalogPhoto({ id, sizes }: { id: CatalogPhotoId; sizes: string }) {
  const photo = catalogPhotos[id];
  if (!photo) return null;

  return (
    <span className="catalog-photo">
      <Image src={`/catalog/${id}.webp`} alt="" fill sizes={sizes} unoptimized />
    </span>
  );
}
