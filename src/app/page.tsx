"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { nanoid } from "nanoid";

export default function Home() {
  const router = useRouter();
  const [roomId, setRoomId] = useState("");

  function handleCreate() {
    const id = nanoid(8);
    router.push(`/room/${id}`);
  }

  function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (roomId.trim()) {
      const id = roomId.trim().split("/").pop() || roomId.trim();
      router.push(`/room/${id}`);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Poker Planning
          </h1>
          <p className="mt-2 text-gray-500">
            Estimate story points with your team in real-time
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleCreate}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Create New Room
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-gray-50 px-2 text-gray-500">or join existing</span>
            </div>
          </div>

          <form onSubmit={handleJoin} className="flex gap-2">
            <input
              type="text"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="Room ID or link"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={!roomId.trim()}
              className="rounded-lg bg-gray-800 px-6 py-3 font-semibold text-white transition hover:bg-gray-900 disabled:opacity-40"
            >
              Join
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
