"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

const EASE = [0.16, 1, 0.3, 1] as const;

type BootcampContent = typeof SITE_CONTENT.bootcamp;

/** Academy page block for the 2027 bootcamp, with the shared interest-form link. */
export default function BootcampInterest({
  content = SITE_CONTENT.bootcamp,
}: {
  content?: BootcampContent;
}) {
  return (
    <section id="join-2027" className="bg-[#FAF9F5] px-6 py-24 lg:px-8">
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

        <div className="mt-14 grid gap-5 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B7280]">
              {content.waysLabel}
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {content.ways.map((way, i) => (
                <motion.li
                  key={`${way.title}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                  className="rounded-2xl border border-[#1A1A1A]/10 bg-white p-6 transition-colors duration-300 hover:border-[#6B21E8]/50"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B21E8]">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-[#1A1A1A]">
                    {way.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                    {way.desc}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="flex flex-col rounded-2xl bg-[#4C0F9E] p-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C084FC]">
              {content.tracksLabel}
            </p>
            <ul className="mt-5 flex-1 space-y-3">
              {content.tracks.map((track) => (
                <li
                  key={track}
                  className="rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white"
                >
                  {track}
                </li>
              ))}
            </ul>
            <a
              href={content.interestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-[#6B21E8] transition-colors duration-300 hover:bg-[#E9D5FF]"
            >
              {content.buttonLabel}
              <ExternalLink className="h-4 w-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
