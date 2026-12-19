"use client";

import { AnimatePresence, m as motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type NavLink = { label: string; href: string };

type Props = {
  links: NavLink[];
  /** Visual style of the open menu. */
  variant?: "drawer" | "fullscreen" | "dropdown" | "sheet";
  buttonClassName?: string;
  panelClassName?: string;
  linkClassName?: string;
  /** Extra content rendered under the links (e.g. CTA, phone number). */
  footer?: ReactNode;
  label?: string;
  /** Show the toggle on all breakpoints (for full-screen navigation concepts). */
  always?: boolean;
  icon?: ReactNode;
};

/**
 * Accessible, animated mobile navigation. Closes on link click and Escape,
 * locks body scroll while open.
 */
export function MobileMenu({
  links,
  variant = "drawer",
  buttonClassName,
  panelClassName,
  linkClassName,
  footer,
  label = "Menu",
  always = false,
  icon,
}: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const panelMotion = {
    drawer: { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } },
    fullscreen: { initial: { clipPath: "circle(0% at 95% 5%)" }, animate: { clipPath: "circle(150% at 95% 5%)" }, exit: { clipPath: "circle(0% at 95% 5%)" } },
    dropdown: { initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 } },
    sheet: { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } },
  }[variant];

  const position = {
    drawer: "fixed inset-y-0 right-0 w-[min(86vw,380px)]",
    fullscreen: "fixed inset-0",
    dropdown: "absolute left-3 right-3 top-full mt-2 rounded-2xl",
    sheet: "fixed inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl",
  }[variant];

  return (
    <div className={cn(!always && "lg:hidden", variant === "dropdown" && "static")}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : `Open ${label.toLowerCase()}`}
        onClick={() => setOpen((v) => !v)}
        className={cn("relative z-[70] inline-flex items-center gap-2", buttonClassName)}
      >
        {open ? <X className="size-6" aria-hidden /> : (icon ?? <Menu className="size-6" aria-hidden />)}
      </button>
      <AnimatePresence>
        {open && (
          <>
            {variant !== "fullscreen" && variant !== "dropdown" && (
              <motion.div
                className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              />
            )}
            <motion.nav
              aria-label="Mobile"
              className={cn(position, "z-[65] flex flex-col overflow-y-auto p-8", variant === "fullscreen" && "justify-center", panelClassName)}
              {...panelMotion}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            >
              <ul className={cn("flex flex-col gap-1", variant === "drawer" && "mt-16")}>
                {links.map((l, i) => (
                  <motion.li
                    key={l.href + l.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                  >
                    <a href={l.href} onClick={() => setOpen(false)} className={cn("block py-2", linkClassName)}>
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              {footer && <div className="mt-8" onClick={() => setOpen(false)}>{footer}</div>}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
