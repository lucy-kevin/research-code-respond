"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Fellow } from "@/data/fellows";
import { SITE_CONTENT } from "@/data/site-content";

const EASE = [0.16, 1, 0.3, 1] as const;

type GraduatesContent = typeof SITE_CONTENT.graduates;

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * Graduates of the 2026 bootcamp, from the fellows table (graduated = true).
 * variant="full" renders the section on the Academy page; variant="teaser"
 * renders a short banner with a link to it, for the home page.
 */
export default function Graduates({
  fellows,
  content = SITE_CONTENT.graduates,
  variant = "full",
  interestUrl,
  buttonLabel,
}: {
  fellows: Fellow[];
  content?: GraduatesContent;
  variant?: "full" | "teaser";
  interestUrl?: string;
  buttonLabel?: string;
}) {
  if (variant === "teaser") {
    return (
      <section className="bg-[#FAF9F5] px-6 pb-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl border border-[#1A1A1A]/10 bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#6B21E8]">
              {content.eyebrow}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#1A1A1A]">
              {content.resultsLine}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
              {content.countLine}
            </p>
          </div>
          <div className="flex w-fit shrink-0 flex-wrap gap-3">
            <Link
              href={content.teaserHref}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#6B21E8]"
            >
              {content.teaserLinkLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            {interestUrl && buttonLabel && (
              <a
                href={interestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#6B21E8] px-6 py-3 text-sm font-medium text-[#6B21E8] transition-colors duration-300 hover:bg-[#6B21E8] hover:text-white"
              >
                {buttonLabel}
                <ExternalLink className="h-4 w-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </motion.div>
      </section>
    );
  }

  const graduates = fellows.filter((f) => f.graduated);

  return (
    <section id="graduates" className="bg-[#FAF9F5] px-6 pb-28 lg:px-8">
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
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#4C0F9E]">
            {content.countLine}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {graduates.map((fellow, i) => (
            <motion.div
              key={fellow.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: EASE }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#1A1A1A]/8 bg-white">
                {fellow.photo ? (
                  <Image
                    src={fellow.photo}
                    alt={fellow.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6B21E8] to-[#4C0F9E]">
                    <span className="font-display text-4xl text-white/90">
                      {initials(fellow.name)}
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-3 text-sm font-medium text-[#1A1A1A]">
                {fellow.name}
              </p>
              {fellow.track && (
                <p className="mt-0.5 text-xs font-medium text-[#6B21E8]">
                  {fellow.track}
                </p>
              )}
              {fellow.problem && (
                <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                  {fellow.problem}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
