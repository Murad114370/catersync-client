"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type BrandLogoProps = {
  variant?: "default" | "onDark";
};

export function BrandLogo({ variant = "default" }: BrandLogoProps) {
  const isOnDark = variant === "onDark";

  return (
    <motion.span
      initial="rest"
      animate="rest"
      whileHover="hover"
      className={`group inline-flex select-none items-center gap-2.5 ${
        isOnDark ? "text-primary-foreground" : "text-primary"
      }`}
    >
      {/* Solid emblem: serving cloche */}
      <span
        className={`grid size-10 place-items-center rounded-full shadow-sm ${
          isOnDark ? "bg-white text-primary" : "bg-primary text-white"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-6 overflow-visible"
        >
          <motion.g
            variants={{ rest: { y: 0 }, hover: { y: -1.5 } }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <path d="M4.5 15.5a7.5 7.5 0 0 1 15 0" />
            <circle cx="12" cy="6.2" r="1.35" fill="currentColor" stroke="none" />
          </motion.g>
          <path d="M3 18.5h18" />
        </svg>
      </span>

      {/* Wordmark */}
      <span className="flex flex-col pt-1 leading-none">
        <span className="font-serif text-[23px] font-bold tracking-tight">
          Cate
          <span className="relative inline-block">
            r
            {/* Light chef hat on top of "r" */}
            <motion.svg
              viewBox="3 5 20 20"
              fill="currentColor"
              aria-hidden="true"
              className="absolute -top-[6px] left-0 size-[14px] opacity-25"
              variants={{ rest: { rotate: 14, y: -1 }, hover: { rotate: 4, y: -2 } }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <path d="M7 21V18.5C2 17.5 2.5 10 8.5 10.5C9 5 17 5 17.5 10.5C23.5 10 24 17.5 19 18.5V21Z" />
              <rect x="7" y="22.3" width="12" height="2.4" rx="1" />
            </motion.svg>
          </span>
          <span className="font-normal">Sync</span>
        </span>
        <span
          className={`mt-1 h-[1.5px] w-0 transition-all duration-300 ease-out group-hover:w-full ${
            isOnDark ? "bg-white" : "bg-primary"
          }`}
        />
      </span>
    </motion.span>
  );
}