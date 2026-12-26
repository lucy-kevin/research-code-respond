"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";
import ImageLightbox from "@/components/ImageLightbox";

const EASE = [0.16, 1, 0.3, 1] as const;

type MomentsContent = typeof SITE_CONTENT.moments;
type Item = MomentsContent["items"][number];

function Tile({
  item,
  delay,
  className,
  featured,
  onOpen,
}: {
  item: Item;
  delay: number;
  className: string;
  featured: boolean;
  onOpen: () => void;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#1A1A1A]/10 bg-white transition-shadow duration-500 hover:shadow-[0_22px_55px_-14px_rgba(76,15,158,0.45)] ${className}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger: ${item.alt}`}
        className={`relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-[#2E1065] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6B21E8] ${featured ? "lg:aspect-auto lg:min-h-[300px] lg:flex-1" : ""}`}
      >
        {/* Blurred backdrop so any aspect ratio fills the frame without cropping */}
        <Image
          src={item.src}
          alt=""
          aria-hidden
          fill
          sizes="64px"
          className="scale-125 object-cover opacity-30 blur-2xl"
        />
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 720px"
          className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#4C0F9E] opacity-0 shadow-lg transition-opacity duration-500 group-hover:opacity-100 pointer-coarse:opacity-100 motion-reduce:transition-none">
          <Maximize2 className="h-4 w-4" strokeWidth={2} />
        </span>
      </button>
      <figcaption className="px-5 py-4">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B21E8]">
          {item.tag}
        </span>
        <span className="mt-1.5 block text-sm leading-snug text-[#4B5563]">
          {item.caption}
        </span>
      </figcaption>
    </motion.figure>
  );
}

/**
 * "Moments from the bootcamp": slides and screens from live sessions, in a
 * bento layout with captions and a lightbox. `pick` selects a subset (used on
 * the Partner page); five items get the featured bento, any other count gets
 * an even grid.
 */
export default function BootcampMoments({
  content = SITE_CONTENT.moments,
  pick,
  heading,
  subheading,
}: {
  content?: MomentsContent;
  pick?: number[];
  heading?: string;
  subheading?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const items: Item[] = pick
    ? pick.map((i) => content.items[i]).filter(Boolean)
    : content.items;
  if (items.length === 0) return null;

  const bento = items.length === 5;
  const positions = bento
    ? [
        "sm:col-span-2 lg:col-span-4 lg:row-span-2",
        "lg:col-span-2",
        "lg:col-span-2",
        "lg:col-span-3",
        "sm:col-span-2 lg:col-span-3",
      ]
    : items.map(() => "");

  return (
    <section id="moments" className="bg-[#FAF9F5] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium tracking-wide text-[#6B21E8]">
            {content.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase tracking-tight text-[#1A1A1A] sm:text-5xl">
            {heading ?? content.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280]">
            {subheading ?? content.subheading}
          </p>
        </motion.div>

        <div
          className={`mt-12 grid gap-4 ${
            bento
              ? "sm:grid-cols-2 lg:grid-cols-6"
              : items.length === 1
                ? "grid-cols-1"
                : items.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {items.map((item, i) => (
            <Tile
              key={item.src}
              item={item}
              delay={i * 0.08}
              className={positions[i]}
              featured={bento && i === 0}
              onOpen={() => setOpen(i)}
            />
          ))}
        </div>
      </div>

      <ImageLightbox
        label={content.heading}
        images={items.map((it) => ({
          src: it.src,
          alt: it.alt,
          caption: `${it.tag}: ${it.caption}`,
        }))}
        index={open}
        onIndex={setOpen}
      />
    </section>
  );
}
