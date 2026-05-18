"use client";

import type { Participant, CardValue } from "@/lib/types";
import {
  computeDistribution,
  computeAverage,
  computeAgreement,
} from "@/lib/voteStats";

interface VoteHistogramProps {
  participants: Participant[];
}

function getAgreementConfig(score: number): {
  label: string;
  bg: string;
  text: string;
} {
  if (score === 100)
    return {
      label: "Full consensus",
      bg: "bg-green-100",
      text: "text-green-700",
    };
  if (score >= 70)
    return {
      label: "Strong agreement",
      bg: "bg-green-100",
      text: "text-green-700",
    };
  if (score >= 50)
    return {
      label: "Moderate agreement",
      bg: "bg-yellow-100",
      text: "text-yellow-700",
    };
  return { label: "Low agreement", bg: "bg-red-100", text: "text-red-700" };
}

export function VoteHistogram({ participants }: VoteHistogramProps) {
  const distribution = computeDistribution(participants);
  const average = computeAverage(participants);
  const agreement = computeAgreement(participants);
  const agreementConfig = getAgreementConfig(agreement);

  if (distribution.size === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
        <p className="text-sm text-gray-400 italic">No votes cast</p>
      </div>
    );
  }

  const maxCount = Math.max(...distribution.values());

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
      <div className="flex gap-6">
        {/* Bars */}
        <div className="flex flex-1 items-end justify-center gap-3">
          {[...distribution.entries()].map(([value, count]) => (
            <HistogramBar
              key={value}
              value={value}
              count={count}
              maxCount={maxCount}
            />
          ))}
        </div>

        {/* Summary panel */}
        <div className="flex flex-col items-center justify-center gap-4 border-l border-gray-100 pl-6 min-w-[120px]">
          <div className="text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Average
            </p>
            <p className="text-3xl font-bold text-blue-600 mt-1">
              {average ?? "—"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Agreement
            </p>
            <span
              className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${agreementConfig.bg} ${agreementConfig.text}`}
            >
              {agreementConfig.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HistogramBar({
  value,
  count,
  maxCount,
}: {
  value: CardValue;
  count: number;
  maxCount: number;
}) {
  const pct = (count / maxCount) * 100;

  return (
    <div className="flex flex-col items-center gap-1.5">
      {/* Bar container */}
      <div className="flex h-24 w-9 items-end">
        <div
          className="w-full rounded-t-md bg-blue-500 transition-all duration-300"
          style={{ height: `${pct}%` }}
        />
      </div>
      {/* Card value badge */}
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold bg-blue-100 text-blue-700">
        {value}
      </span>
      {/* Vote count */}
      <span className="text-xs text-gray-500">
        {count} {count === 1 ? "Vote" : "Votes"}
      </span>
    </div>
  );
}
