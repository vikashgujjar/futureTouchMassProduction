"use client";

import { motion, MotionConfig, useScroll, useTransform, useInView, animate } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Global motion settings: respects the user's reduced-motion preference. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Moves its children vertically as the element scrolls through the viewport.
 * The container must be positioned (absolute/relative) and sized by the caller;
 * the moving layer is over-sized by `offset` so edges never show.
 */
export function Parallax({ children, offset = 80, className }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y, top: -offset, bottom: -offset }} className="absolute inset-x-0">
        {children}
      </motion.div>
    </div>
  );
}

/** Slowly zooms an image as the section scrolls (Ken Burns on scroll). */
export function ScrollZoom({ children, className, from = 1.15, to = 1 }: { children: ReactNode; className?: string; from?: number; to?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [from, to]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Word-by-word headline reveal (the wrapper is observed, words animate inside masks). */
export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={text}
      role="text"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Animated number that counts up when scrolled into view. */
export function CountUp({ to, suffix = "", prefix = "", duration = 1.8, className }: { to: number; suffix?: string; prefix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration, ease: "easeOut", onUpdate: (v) => setValue(v) });
    return () => controls.stop();
  }, [inView, to, duration]);
  const shown = Number.isInteger(to) ? Math.round(value).toLocaleString("en-IN") : value.toFixed(1);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

/** Element that gently floats up and down (used for badges/stickers). */
export function Float({ children, className, amplitude = 10, duration = 5 }: { children: ReactNode; className?: string; amplitude?: number; duration?: number }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Hover-tilt card (3D). */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const [r, setR] = useState({ x: 0, y: 0 });
  return (
    <motion.div
      className={className}
      style={{ perspective: 1000 }}
      onMouseMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        setR({ x: ((e.clientY - b.top) / b.height - 0.5) * -8, y: ((e.clientX - b.left) / b.width - 0.5) * 8 });
      }}
      onMouseLeave={() => setR({ x: 0, y: 0 })}
      animate={{ rotateX: r.x, rotateY: r.y }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
    >
      {children}
    </motion.div>
  );
}
