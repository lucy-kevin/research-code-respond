"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";
import TalkGallery from "@/components/TalkGallery";

const EASE = [0.16, 1, 0.3, 1] as const;

type RecognitionContent = typeof SITE_CONTENT.recognition;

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

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {content.talks.map((talk, i) => (
            <motion.article
              key={`${talk.title}-${i}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2E1065] via-[#3B0764] to-[#4C0F9E] p-6 text-white shadow-xl ring-1 ring-white/10 sm:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#C084FC]/25 blur-3xl"
              />
              <div className="relative">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C084FC]">
                  <Mic className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Talk
                </p>
                <h3 className="mt-4 font-display text-2xl uppercase leading-tight tracking-tight sm:text-3xl">
                  {talk.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E9D5FF]/85">
                  {talk.desc}
                </p>
                {"images" in talk && talk.images && talk.images.length > 0 && (
                  <TalkGallery title={talk.title} images={talk.images} />
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
