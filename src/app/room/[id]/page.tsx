"use client";

import { use } from "react";
import { useRoom } from "@/hooks/useRoom";
import { CardDeck } from "@/components/CardDeck";
import { ParticipantList } from "@/components/ParticipantList";
import { VoteHistogram } from "@/components/VoteHistogram";
import { RoomControls } from "@/components/RoomControls";
import { JoinDialog } from "@/components/JoinDialog";
import { Snackbar } from "@/components/Snackbar";
import { CatAdsSidebar, CatAdsBanner } from "@/components/CatAds";
import type { CardValue } from "@/lib/types";

export default function RoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: roomId } = use(params);
  const { state, joined, join, vote, reveal, hide, reset, toggleAds, myId, me, isAdmin, notification, clearNotification } =
    useRoom(roomId);

  if (!joined) {
    return <JoinDialog onJoin={join} />;
  }

  const myVote = me?.vote as CardValue | null;
  const adsEnabled = state?.adsEnabled ?? false;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex gap-6">
        {/* Main content */}
        <div className="flex-1 min-w-0 space-y-8">
          <header className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Poker Planning</h1>
            <div className="flex items-center gap-3">
              {isAdmin && (
                <button
                  onClick={toggleAds}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    adsEnabled
                      ? "border-orange-300 bg-orange-50 text-orange-700 hover:bg-orange-100"
                      : "border-gray-300 bg-white text-gray-500 hover:bg-gray-50"
                  }`}
                  title={adsEnabled ? "Disable cat ads" : "Enable cat ads"}
                >
                  <span className="text-base">🐱</span>
                  {adsEnabled ? "Ads ON" : "Ads"}
                </button>
              )}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
                {state?.participants.length ?? 0} online
              </div>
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
                  {state.revealed ? "Results" : "Reveal the cards"}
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

              {state.revealed && (
                <VoteHistogram participants={state.participants} />
              )}

              <ParticipantList
                participants={state.participants}
                revealed={state.revealed}
                myId={myId}
              />
            </>
          )}

          {/* Bottom banner ads */}
          {adsEnabled && <CatAdsBanner />}
        </div>

        {/* Sidebar ads */}
        {adsEnabled && <CatAdsSidebar />}
      </div>
      <Snackbar message={notification} onClose={clearNotification} />
    </div>
  );
}
