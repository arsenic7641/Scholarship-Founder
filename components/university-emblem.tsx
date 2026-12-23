import Image from "next/image";

export function UniversityEmblem({ src, size, cropWordmark = false }: { src: string; size: number; cropWordmark?: boolean }) {
  return (
    <span className={cropWordmark ? "university-emblem crop-wordmark" : "university-emblem"} style={{ width: size, height: size }}>
      <Image src={src} alt="" width={cropWordmark ? 444 : size} height={cropWordmark ? 101 : size} unoptimized />
    </span>
  );
}
