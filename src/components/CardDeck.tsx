"use client";

import { CARD_VALUES, type CardValue } from "@/lib/types";
import { Card } from "./Card";

interface CardDeckProps {
  selectedValue: CardValue | null;
  onSelect: (value: CardValue | null) => void;
  disabled: boolean;
}

export function CardDeck({ selectedValue, onSelect, disabled }: CardDeckProps) {
  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-gray-700">
          Provide an effort estimate - choose one of the cards
        </h2>
        <p className="text-sm text-gray-500">
          Each team member should estimate the complexity of the task (user story) to be completed.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        {CARD_VALUES.map((value) => (
          <Card
            key={value}
            value={value}
            selected={selectedValue === value}
            disabled={disabled}
            onClick={() => {
              if (disabled) return;
              onSelect(selectedValue === value ? null : value);
            }}
          />
        ))}
      </div>
    </div>
  );
}
