"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { getSocket } from "@/lib/socket";
import type { RoomState, CardValue } from "@/lib/types";

export function useRoom(roomId: string) {
  const [state, setState] = useState<RoomState | null>(null);
  const [connected, setConnected] = useState(false);
  const [joined, setJoined] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const joinedRef = useRef(false);
  const nameRef = useRef<string>("");

  useEffect(() => {
    const socket = getSocket();

    function onConnect() {
      setConnected(true);
      if (joinedRef.current && nameRef.current) {
        socket.emit("room:join", roomId, nameRef.current);
      }
    }

    function onDisconnect() {
      setConnected(false);
    }

    function onRoomState(newState: RoomState) {
      setState(newState);
    }

    function onNotification(message: string) {
      setNotification(message);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("room:state", onRoomState);
    socket.on("room:notification", onNotification);

    if (!socket.connected) {
      socket.connect();
    } else {
      setConnected(true);
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("room:state", onRoomState);
      socket.off("room:notification", onNotification);
    };
  }, [roomId]);

  const join = useCallback(
    (name: string) => {
      nameRef.current = name;
      joinedRef.current = true;
      setJoined(true);
      const socket = getSocket();
      if (socket.connected) {
        socket.emit("room:join", roomId, name);
      }
    },
    [roomId]
  );

  const vote = useCallback(
    (value: CardValue | null) => {
      getSocket().emit("room:vote", roomId, value);
    },
    [roomId]
  );

  const reveal = useCallback(() => {
    getSocket().emit("room:reveal", roomId);
  }, [roomId]);

  const hide = useCallback(() => {
    getSocket().emit("room:hide", roomId);
  }, [roomId]);

  const reset = useCallback(() => {
    getSocket().emit("room:reset", roomId);
  }, [roomId]);

  const toggleAds = useCallback(() => {
    getSocket().emit("room:toggle-ads", roomId);
  }, [roomId]);

  const myId = getSocket().id;
  const me = state?.participants.find((p) => p.id === myId);
  const isAdmin = me?.isAdmin ?? false;

  const clearNotification = useCallback(() => setNotification(null), []);

  return { state, connected, joined, join, vote, reveal, hide, reset, toggleAds, myId, me, isAdmin, notification, clearNotification };
}
