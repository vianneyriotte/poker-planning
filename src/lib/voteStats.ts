import type { Participant, CardValue } from "./types";
import { CARD_VALUES } from "./types";

export function computeAverage(participants: Participant[]): string | null {
  const numericVotes = participants
    .map((p) => p.vote)
    .filter((v): v is CardValue => v !== null && v !== "?" && v !== "\u2615")
    .map(Number)
    .filter((n) => !isNaN(n));

  if (numericVotes.length === 0) return null;
  const avg = numericVotes.reduce((a, b) => a + b, 0) / numericVotes.length;
  return avg.toFixed(1).replace(/\.0$/, "");
}

export function computeDistribution(
  participants: Participant[],
): Map<CardValue, number> {
  const counts = new Map<CardValue, number>();
  for (const p of participants) {
    if (p.vote === null) continue;
    counts.set(p.vote, (counts.get(p.vote) ?? 0) + 1);
  }

  // Return in CARD_VALUES order
  const ordered = new Map<CardValue, number>();
  for (const val of CARD_VALUES) {
    const count = counts.get(val);
    if (count !== undefined) {
      ordered.set(val, count);
    }
  }
  return ordered;
}

export function computeAgreement(participants: Participant[]): number {
  const voters = participants.filter((p) => p.vote !== null);
  if (voters.length === 0) return 0;

  const counts = new Map<CardValue, number>();
  for (const p of voters) {
    counts.set(p.vote!, (counts.get(p.vote!) ?? 0) + 1);
  }

  const maxCount = Math.max(...counts.values());
  return Math.round((maxCount / voters.length) * 100);
}
