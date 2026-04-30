"use client";

import { use } from "react";
import { useRoom } from "@/hooks/useRoom";
import { CardDeck } from "@/components/CardDeck";
import { ParticipantList } from "@/components/ParticipantList";
import { RoomControls } from "@/components/RoomControls";
import { JoinDialog } from "@/components/JoinDialog";
import { Snackbar } from "@/components/Snackbar";
import type { CardValue } from "@/lib/types";

export default function RoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: roomId } = use(params);
  const { state, joined, join, vote, reveal, hide, reset, myId, me, isAdmin, notification, clearNotification } =
    useRoom(roomId);

  if (!joined) {
    return <JoinDialog onJoin={join} />;
  }

  const myVote = me?.vote as CardValue | null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Poker Planning</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
          {state?.participants.length ?? 0} online
        </div>
      </header>

      <CardDeck
        selectedValue={myVote}
        onSelect={(value) => vote(value)}
        disabled={state?.revealed ?? false}
      />

      {state && (
        <>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-500">
              {state.revealed
                ? "Results"
                : "Reveal the cards"}
            </h3>
            <p className="text-xs text-gray-400">
              {state.revealed
                ? "Votes have been revealed. Discuss the estimates with your team."
                : "Once everyone has submitted their effort estimates, the organizer reveals the cards."}
            </p>
          </div>

          <RoomControls
            revealed={state.revealed}
            isAdmin={isAdmin}
            onReveal={reveal}
            onHide={hide}
            onReset={reset}
            roomId={roomId}
          />

          <ParticipantList
            participants={state.participants}
            revealed={state.revealed}
            myId={myId}
          />
        </>
      )}
      <Snackbar message={notification} onClose={clearNotification} />
    </div>
  );
}
