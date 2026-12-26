"use client";

import { MotionConfig } from "framer-motion";

/**
 * Honours the visitor's "reduce motion" setting for every framer-motion
 * animation on the site (scroll reveals, count-ups, layout transitions).
 * CSS transitions use the `motion-reduce:` classes instead.
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
