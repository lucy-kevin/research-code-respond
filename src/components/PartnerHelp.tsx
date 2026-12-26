"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

const EASE = [0.16, 1, 0.3, 1] as const;

type PartnerHelpContent = typeof SITE_CONTENT.partnerHelp;

export default function PartnerHelp({
  content = SITE_CONTENT.partnerHelp,
  interestUrl,
  buttonLabel,
}: {
  content?: PartnerHelpContent;
  interestUrl: string;
  buttonLabel: string;
}) {
  return (
    <section id="how-to-help" className="bg-[#FAF9F5] px-6 py-24 lg:px-8">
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item, i) => (
            <motion.div
              key={`${item.title}-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="flex h-full flex-col rounded-2xl border border-[#1A1A1A]/10 bg-white p-7 transition-colors duration-300 hover:border-[#6B21E8]/50"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B21E8]">
                0{i + 1}
              </p>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-[#1A1A1A]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-12 flex flex-wrap gap-3"
        >
          <Link
            href={content.ctaHref}
            className="group inline-flex items-center gap-2 rounded-full bg-[#6B21E8] px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#4C0F9E]"
          >
            {content.ctaLabel}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={interestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#6B21E8] px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-[#6B21E8] transition-colors duration-300 hover:bg-[#6B21E8] hover:text-white"
          >
            {buttonLabel}
            <ExternalLink className="h-4 w-4" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
