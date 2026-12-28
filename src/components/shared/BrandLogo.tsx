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
        isOnDark ? "text-white" : "text-[#1B2E40]"
      }`}
    >
      <span
        className={`grid size-9 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
          isOnDark
            ? "bg-[#D8A643] text-[#1B2E40]"
            : "bg-[#1B2E40] text-[#D8A643]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-5 overflow-visible"
        >
          <motion.g
            variants={{ rest: { y: 0 }, hover: { y: -1.6 } }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <path d="M4.5 15.5a7.5 7.5 0 0 1 15 0" />
            <circle cx="12" cy="6.2" r="1.25" fill="currentColor" stroke="none" />
          </motion.g>
          <path d="M3 18.5h18" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-heading text-[20px] font-bold tracking-tight">
          Cater
          <span
            className={`font-normal ${
              isOnDark ? "text-[#E6BA5A]" : "text-[#B88628]"
            }`}
          >
            Sync
          </span>
        </span>
        <span className="mt-1 h-[1.5px] w-0 bg-[#D8A643] transition-all duration-300 ease-out group-hover:w-full" />
      </span>
    </motion.span>
  );
}