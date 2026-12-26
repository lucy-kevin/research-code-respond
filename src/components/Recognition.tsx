"use client";

import { motion } from "framer-motion";
import { Mic, Trophy } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

const EASE = [0.16, 1, 0.3, 1] as const;

type RecognitionContent = typeof SITE_CONTENT.recognition;

type Entry = { title: string; desc: string };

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

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <EntryColumn label="Talks" icon={Mic} entries={content.talks} delay={0} />
          <EntryColumn
            label="Honours"
            icon={Trophy}
            entries={content.honours}
            delay={0.1}
          />
        </div>
      </div>
    </section>
  );
}
