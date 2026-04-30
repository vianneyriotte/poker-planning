"use client";

import { useState } from "react";

interface RoomControlsProps {
  revealed: boolean;
  isAdmin: boolean;
  onReveal: () => void;
  onHide: () => void;
  onReset: () => void;
  roomId: string;
}

export function RoomControls({
  revealed,
  isAdmin,
  onReveal,
  onHide,
  onReset,
  roomId,
}: RoomControlsProps) {
  const [copied, setCopied] = useState(false);

  function copyLink() {
    const url = `${window.location.origin}/room/${roomId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {isAdmin && !revealed && (
          <button
            onClick={onReveal}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Show
          </button>
        )}
        {isAdmin && revealed && (
          <button
            onClick={onHide}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Hide
          </button>
        )}
        {isAdmin && revealed && (
          <button
            onClick={onReset}
            className="rounded-lg bg-gray-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-900"
          >
            New Round
          </button>
        )}
        {isAdmin && !revealed && (
          <button
            onClick={onReset}
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Delete Estimates
          </button>
        )}
      </div>
      <button
        onClick={copyLink}
        className="flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        title="Copy room link"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-1.505a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.34 8.374" />
        </svg>
        {copied ? "Copied!" : "Invite"}
      </button>
    </div>
  );
}
