import Image from "next/image";
import type { Img } from "@/lib/content";

/**
 * Every photo/render on the site. Options map to the motion director:
 *  reveal   → [data-img-reveal] sheet unroll + scale settle
 *  parallax → oversized inner layer with [data-parallax]
 *  tilt     → [data-tilt] (DraftFx velocity lean)
 *  crosshair→ drafting crosshair cursor over it (desktop)
 */
export function Picture({
  img,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  priority,
  reveal,
  parallax,
  tilt = true,
  crosshair,
  fit = "cover",
}: {
  img: Img;
  alt?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  reveal?: boolean | "left";
  parallax?: number;
  tilt?: boolean;
  crosshair?: boolean;
  fit?: "cover" | "contain";
}) {
  const image = (
    <Image
      src={img.src}
      alt={alt ?? img.alt ?? ""}
      width={img.width}
      height={img.height}
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={img.blur}
      className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${imgClassName}`}
    />
  );
  return (
    <div
      className={`relative overflow-hidden ${parallax ? "parallax-frame" : ""} ${className}`}
      {...(reveal ? { "data-img-reveal": reveal === "left" ? "left" : "" } : {})}
      {...(tilt ? { "data-tilt": "" } : {})}
      {...(crosshair ? { "data-crosshair": "" } : {})}
    >
      {parallax ? <div data-parallax={parallax}>{image}</div> : image}
    </div>
  );
}
