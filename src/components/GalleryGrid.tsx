import Image from "next/image";

export type GalleryImage = {
  src: string;
  alt: string;
};

type GalleryGridProps = {
  images: GalleryImage[];
  className?: string;
};

export function GalleryGrid({ images, className = "" }: GalleryGridProps) {
  return (
    <ul
      className={`grid gap-4 sm:grid-cols-3 ${className}`.trim()}
    >
      {images.map((img) => (
        <li
          key={img.src}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--color-deli-blue)]/15 bg-[var(--color-deli-sand)]/30"
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover"
            sizes="(min-width: 640px) 33vw, 100vw"
          />
        </li>
      ))}
    </ul>
  );
}
