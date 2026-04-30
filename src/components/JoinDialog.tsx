"use client";

import { useState, useEffect } from "react";

interface JoinDialogProps {
  onJoin: (name: string) => void;
}

export function JoinDialog({ onJoin }: JoinDialogProps) {
  const [name, setName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("poker-planning-name");
    if (saved) setName(saved);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed) {
      localStorage.setItem("poker-planning-name", trimmed);
      onJoin(trimmed);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl">
        <h2 className="text-xl font-bold text-gray-900">Join Room</h2>
        <p className="mt-1 text-sm text-gray-500">
          Enter your name to join the planning session
        </p>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoFocus
            maxLength={30}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-40"
          >
            Join
          </button>
        </form>
      </div>
    </div>
  );
}
