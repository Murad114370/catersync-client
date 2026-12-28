"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const ITEMS = [
  "Weddings",
  "Corporate Events",
  "Family Feasts",
  "Outdoor Gatherings",
];

export function HeroEventTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % ITEMS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-primary/85 px-3 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-md">
      <span
        className="size-1.5 rounded-full bg-accent"
        aria-hidden="true"
      />
      <span className="text-white/75">Curated for</span>
      <span className="relative h-4 min-w-[132px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={ITEMS[index]}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center font-semibold text-[#F4DDA0]"
          >
            {ITEMS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}