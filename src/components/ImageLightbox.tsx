"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

export type LightboxImage = { src: string; alt: string; caption?: string };

/** Full-screen viewer: arrows, Esc, swipe-free tap targets, scroll lock. */
export default function ImageLightbox({
  label,
  images,
  index,
  onIndex,
}: {
  label: string;
  images: LightboxImage[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;

  const go = useCallback(
    (step: number) => {
      if (index !== null) onIndex((index + step + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, go, onIndex]);

  const current = index === null ? null : images[index];

  return (
    <AnimatePresence>
      {current && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#12062C]/90 p-4 backdrop-blur-md"
          onClick={() => onIndex(null)}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close gallery"
            onClick={() => onIndex(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#C084FC]"
          >
            <X className="h-5 w-5" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative h-[74vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="rounded-xl object-contain"
            />
          </motion.div>

          <div className="absolute bottom-4 left-1/2 w-[min(90vw,40rem)] -translate-x-1/2 text-center">
            {current.caption && (
              <p className="text-sm leading-snug text-white/90">
                {current.caption}
              </p>
            )}
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              {index + 1} / {count}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
