"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import ImageLightbox from "@/components/ImageLightbox";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * One framed image. The picture is shown whole (never cropped) over a blurred
 * copy of itself, so slides, portraits and landscapes all look intentional.
 */
function Frame({
  src,
  alt,
  sizes,
  delay,
  onOpen,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  delay: number;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`View larger: ${alt}`}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#1E0A4A] ring-1 ring-white/15 transition-shadow duration-500 hover:shadow-[0_18px_50px_-12px_rgba(192,132,252,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${className}`}
    >
      {/* Blurred backdrop */}
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes="64px"
        className="scale-125 object-cover opacity-70 blur-2xl"
      />
      {/* The picture itself, whole */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      {/* Hover sheen + expand cue */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2E1065]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-coarse:opacity-100 motion-reduce:transition-none" />
      <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#4C0F9E] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 pointer-coarse:opacity-100 translate-y-2 motion-reduce:transition-none">
        <Maximize2 className="h-4 w-4" strokeWidth={2} />
      </span>
    </motion.button>
  );
}

export default function TalkGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const count = images.length;

  if (count === 0) return null;

  const [featured, ...rest] = images;
  const altFor = (i: number) => `${title}, image ${i + 1} of ${count}`;

  return (
    <>
      <div className="mt-7 space-y-3">
        <Frame
          src={featured}
          alt={altFor(0)}
          sizes="(max-width: 1024px) 100vw, 560px"
          delay={0.1}
          onOpen={() => setOpen(0)}
        />
        {rest.length > 0 && (
          <div
            className={`grid gap-3 ${rest.length === 1 ? "grid-cols-1" : rest.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
          >
            {rest.map((src, i) => (
              <Frame
                key={src}
                src={src}
                alt={altFor(i + 1)}
                sizes="(max-width: 1024px) 50vw, 280px"
                delay={0.2 + i * 0.1}
                onOpen={() => setOpen(i + 1)}
              />
            ))}
          </div>
        )}
      </div>

      <ImageLightbox
        label={`${title} gallery`}
        images={images.map((src, i) => ({ src, alt: altFor(i) }))}
        index={open}
        onIndex={setOpen}
      />
    </>
  );
}
