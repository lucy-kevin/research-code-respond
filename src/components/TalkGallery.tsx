"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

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
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;

  const go = useCallback(
    (step: number) =>
      setOpen((i) => (i === null ? i : (i + step + count) % count)),
    [count],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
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
  }, [open, go]);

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

      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#12062C]/90 p-4 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close gallery"
              onClick={() => setOpen(null)}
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
              key={open}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative h-[78vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[open]}
                alt={altFor(open)}
                fill
                sizes="100vw"
                className="rounded-xl object-contain"
              />
            </motion.div>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.2em] text-white/70">
              {title} · {open + 1} / {count}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
