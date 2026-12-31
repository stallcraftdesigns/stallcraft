import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shows an uploaded picture. next/image throws for hosts missing from
 * next.config, so anything outside Firebase storage falls back to a plain img.
 */
export function StoredImage({ src, spec, sizes, className }) {
  const fit = cn("absolute inset-0 size-full", spec.contain ? "object-contain" : "object-cover");
  const optimised = typeof src === "string" && src.startsWith("https://storage.googleapis.com/");
  return (
    <div
      className={cn("relative overflow-hidden", spec.contain ? "border border-line bg-white" : "bg-hall", className)}
      style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
    >
      {!src && <ImageOff aria-hidden className="absolute inset-0 m-auto size-5 text-muted" />}
      {src && optimised && <Image src={src} alt="" fill sizes={sizes} className={fit} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && !optimised && <img src={src} alt="" loading="lazy" className={fit} />}
    </div>
  );
}
