"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

const EASE = [0.16, 1, 0.3, 1] as const;

type RecognitionContent = typeof SITE_CONTENT.recognition;

type Entry = { title: string; desc: string; images?: string[] };

function EntryColumn({
  label,
  icon: Icon,
  entries,
  delay,
}: {
  label: string;
  icon: typeof Mic;
  entries: Entry[];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className="rounded-2xl border border-[#1A1A1A]/10 bg-white p-7"
    >
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B21E8]">
        <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
        {label}
      </p>
      <ul className="mt-6 divide-y divide-[#1A1A1A]/8">
        {entries.map((entry, i) => (
          <li key={`${entry.title}-${i}`} className="py-5 first:pt-0 last:pb-0">
            <h3 className="text-base font-semibold leading-snug text-[#1A1A1A]">
              {entry.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
              {entry.desc}
            </p>
            {entry.images && entry.images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {entry.images.map((src) => (
                  <div
                    key={src}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#1A1A1A]/10 bg-[#FAF9F5] p-1.5 transition-transform duration-500 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Image
                      src={src}
                      alt={`${entry.title}, photo from the event`}
                      fill
                      sizes="(max-width: 640px) 50vw, 200px"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Recognition({
  content = SITE_CONTENT.recognition,
}: {
  content?: RecognitionContent;
}) {
  return (
    <section id="recognition" className="bg-[#FAF9F5] px-6 py-24 lg:px-8">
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
            {content.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6B7280]">
            {content.subheading}
          </p>
        </motion.div>

        <div className="mt-14 max-w-2xl">
          <EntryColumn label="Talks" icon={Mic} entries={content.talks} delay={0} />
        </div>

        {content.photos && content.photos.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {content.photos.map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#1A1A1A]/10 bg-white shadow-sm transition-transform duration-500 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
