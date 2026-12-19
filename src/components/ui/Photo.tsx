import Image from "next/image";
import type { Photo as PhotoData } from "@/types/template";
import { cn } from "@/lib/utils";

type Props = {
  photo: PhotoData;
  /** Responsive `sizes` hint; defaults to full viewport width. */
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Classes for the wrapping element (which is `relative` + `overflow-hidden`). */
  frameClassName?: string;
  quality?: number;
  alt?: string;
};

/**
 * A photograph that fills its frame. The frame decides the aspect ratio/size,
 * the image is cropped with object-cover. Renders a neutral tone while the
 * photo manifest has not been generated.
 */
export function Photo({ photo, sizes = "100vw", priority, className, frameClassName, quality, alt }: Props) {
  return (
    <div className={cn(!/\b(absolute|fixed|sticky)\b/.test(frameClassName ?? "") && "relative", "overflow-hidden", frameClassName)}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={alt ?? photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={cn("object-cover", className)}
        />
      ) : (
        <div role="img" aria-label={alt ?? photo.alt} className="absolute inset-0 bg-[linear-gradient(135deg,#d8d4cc,#a9a49b)]" />
      )}
    </div>
  );
}
