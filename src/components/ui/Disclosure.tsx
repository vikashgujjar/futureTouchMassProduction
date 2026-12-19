"use client";

import { AnimatePresence, m as motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { title: string; content: ReactNode; meta?: ReactNode };

/** Single-open accordion. Styling is fully controlled by the caller. */
export function Accordion({
  items,
  className,
  itemClassName,
  buttonClassName,
  panelClassName,
  defaultOpen = 0,
  icon,
}: {
  items: AccordionItem[];
  className?: string;
  itemClassName?: string;
  buttonClassName?: string;
  panelClassName?: string;
  defaultOpen?: number | null;
  icon?: (open: boolean) => ReactNode;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className={className}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={itemClassName}>
            <h3>
              <button
                type="button"
                id={`${base}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn("flex w-full items-center justify-between gap-4 text-left", buttonClassName)}
              >
                <span className="flex-1">{it.title}</span>
                {it.meta}
                {icon ? icon(isOpen) : <Plus className={cn("size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45")} aria-hidden />}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-p${i}`}
                  role="region"
                  aria-labelledby={`${base}-b${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className={panelClassName}>{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export type TabItem = { label: string; content: ReactNode };

/** Accessible tabs with animated active indicator. */
export function Tabs({
  tabs,
  className,
  listClassName,
  tabClassName,
  activeClassName,
  indicatorClassName,
  panelClassName,
}: {
  tabs: TabItem[];
  className?: string;
  listClassName?: string;
  tabClassName?: string;
  activeClassName?: string;
  indicatorClassName?: string;
  panelClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  return (
    <div className={className}>
      <div role="tablist" className={cn("flex flex-wrap gap-2", listClassName)}>
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            type="button"
            id={`${base}-t${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-tp${i}`}
            onClick={() => setActive(i)}
            className={cn("relative isolate", tabClassName, active === i && activeClassName)}
          >
            {active === i && indicatorClassName && (
              <motion.span layoutId={`${base}-ind`} className={cn("absolute inset-0 -z-10", indicatorClassName)} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          id={`${base}-tp${active}`}
          aria-labelledby={`${base}-t${active}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className={panelClassName}
        >
          {tabs[active].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
