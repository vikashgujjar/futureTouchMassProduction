"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export type RevealVariant =
  | "up"
  | "down"
  | "left"
  | "right"
  | "fade"
  | "scale"
  | "blur"
  | "clip"
  | "clip-x"
  | "rotate"
  | "skew";

const ease = [0.16, 1, 0.3, 1] as const;

const variants: Record<RevealVariant, Variants> = {
  up: { hidden: { opacity: 0, y: 48 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -64 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 64 }, show: { opacity: 1, x: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: "blur(16px)", y: 16 }, show: { opacity: 1, filter: "blur(0px)", y: 0 } },
  clip: { hidden: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } },
  "clip-x": { hidden: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } },
  rotate: { hidden: { opacity: 0, rotate: -6, y: 40 }, show: { opacity: 1, rotate: 0, y: 0 } },
  skew: { hidden: { opacity: 0, skewY: 6, y: 50 }, show: { opacity: 1, skewY: 0, y: 0 } },
};

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span" | "figure" | "header" | "footer";
  amount?: number;
};

/**
 * Scroll-triggered entrance animation. Honours prefers-reduced-motion.
 *
 * Clip variants hide the element from the IntersectionObserver while clipped,
 * so for those the outer element (which receives `className`) is observed and
 * an inner full-size layer is clipped. Use clip variants around media.
 */
export function Reveal({ children, variant = "up", delay = 0, duration = 0.9, className, as = "div", amount = 0.2 }: RevealProps) {
  const Comp = motion[as];
  const transition = { duration, delay, ease };
  if (variant === "clip" || variant === "clip-x") {
    const Inner = as === "span" ? motion.span : motion.div;
    return (
      <Comp className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount }} variants={{ hidden: {}, show: {} }}>
        <Inner className="block h-full w-full" variants={variants[variant]} transition={transition}>
          {children}
        </Inner>
      </Comp>
    );
  }
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={variants[variant]}
      transition={transition}
    >
      {children}
    </Comp>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "section";
};

/** Parent that staggers the entrance of its `StaggerItem` children. */
export function Stagger({ children, className, stagger = 0.1, delay = 0, as = "div" }: StaggerProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  variant = "up",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={variants[variant]} transition={{ duration: 0.8, ease }}>
      {children}
    </Comp>
  );
}
