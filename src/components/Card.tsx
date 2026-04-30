"use client";

import type { CardValue } from "@/lib/types";

interface CardProps {
  value: CardValue;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function Card({ value, selected, onClick, disabled }: CardProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative flex h-24 w-16 items-center justify-center rounded-lg border-2 text-lg font-bold
        transition-all duration-150 select-none
        sm:h-28 sm:w-20 sm:text-xl
        ${
          selected
            ? "border-blue-600 bg-blue-600 text-white shadow-lg -translate-y-2"
            : "border-gray-300 bg-white text-gray-700 hover:border-blue-400 hover:shadow-md hover:-translate-y-1"
        }
        ${disabled ? "opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-none" : "cursor-pointer"}
      `}
    >
      <span className="absolute top-1.5 left-2 text-[10px] opacity-40">{value}</span>
      <span>{value}</span>
      <span className="absolute bottom-1.5 right-2 rotate-180 text-[10px] opacity-40">
        {value}
      </span>
    </button>
  );
}
