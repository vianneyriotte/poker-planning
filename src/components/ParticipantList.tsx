"use client";

import type { Participant, CardValue } from "@/lib/types";

interface ParticipantListProps {
  participants: Participant[];
  revealed: boolean;
  myId: string | undefined;
}

function computeAverage(participants: Participant[]): string | null {
  const numericVotes = participants
    .map((p) => p.vote)
    .filter((v): v is CardValue => v !== null && v !== "?" && v !== "\u2615")
    .map(Number)
    .filter((n) => !isNaN(n));

  if (numericVotes.length === 0) return null;
  const avg = numericVotes.reduce((a, b) => a + b, 0) / numericVotes.length;
  return avg.toFixed(1).replace(/\.0$/, "");
}

export function ParticipantList({ participants, revealed, myId }: ParticipantListProps) {
  const average = revealed ? computeAverage(participants) : null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
              Name
            </th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-600 w-32">
              Story Points
            </th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p) => (
            <tr
              key={p.id}
              className={`border-b border-gray-50 last:border-0 ${
                p.id === myId ? "bg-blue-50/50" : ""
              }`}
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800">{p.name}</span>
                  {p.isAdmin && (
                    <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 uppercase">
                      Admin
                    </span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <VoteDisplay vote={p.vote} revealed={revealed} isMe={p.id === myId} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {revealed && average !== null && (
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-3 rounded-b-xl flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-600">Average</span>
          <span className="text-lg font-bold text-blue-600">{average}</span>
        </div>
      )}
    </div>
  );
}

function VoteDisplay({
  vote,
  revealed,
  isMe,
}: {
  vote: CardValue | null;
  revealed: boolean;
  isMe: boolean;
}) {
  if (vote === null) {
    return <span className="text-gray-300">&mdash;</span>;
  }

  if (revealed) {
    return (
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold bg-blue-100 text-blue-700">
        {vote}
      </span>
    );
  }

  // Voted but not revealed
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-green-600">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    </span>
  );
}
