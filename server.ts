import express from "express";
import { createServer } from "http";
import next from "next";
import { Server } from "socket.io";
import {
  getOrCreateRoom,
  addParticipant,
  removeParticipant,
  setVote,
  revealVotes,
  hideVotes,
  resetVotes,
  toggleAds,
  getParticipantName,
  getRoomStateForSocket,
  trackSocket,
  untrackSocket,
} from "./src/lib/room-store";
import type { ServerToClientEvents, ClientToServerEvents } from "./src/lib/types";

const dev = process.env.NODE_ENV !== "production";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();
  const httpServer = createServer(server);

  const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    socket.on("room:join", (roomId, name) => {
      getOrCreateRoom(roomId);
      addParticipant(roomId, socket.id, name);
      trackSocket(socket.id, roomId);
      socket.join(roomId);
      broadcastRoomState(roomId);
    });

    socket.on("room:vote", (roomId, value) => {
      setVote(roomId, socket.id, value);
      broadcastRoomState(roomId);
    });

    socket.on("room:reveal", (roomId) => {
      const name = getParticipantName(roomId, socket.id);
      revealVotes(roomId);
      broadcastRoomState(roomId);
      io.to(roomId).emit("room:notification", `${name} revealed the votes`);
    });

    socket.on("room:hide", (roomId) => {
      const name = getParticipantName(roomId, socket.id);
      hideVotes(roomId);
      broadcastRoomState(roomId);
      io.to(roomId).emit("room:notification", `${name} hid the votes`);
    });

    socket.on("room:reset", (roomId) => {
      resetVotes(roomId);
      broadcastRoomState(roomId);
    });

    socket.on("room:toggle-ads", (roomId) => {
      const name = getParticipantName(roomId, socket.id);
      const enabled = toggleAds(roomId);
      broadcastRoomState(roomId);
      io.to(roomId).emit("room:notification", enabled ? `${name} enabled cat ads 🐱` : `${name} disabled cat ads`);
    });

    socket.on("disconnect", () => {
      const roomId = untrackSocket(socket.id);
      if (roomId) {
        removeParticipant(roomId, socket.id);
        broadcastRoomState(roomId);
      }
    });
  });

  function broadcastRoomState(roomId: string) {
    const sockets = io.sockets.adapter.rooms.get(roomId);
    if (!sockets) return;

    for (const socketId of sockets) {
      const state = getRoomStateForSocket(roomId, socketId);
      if (state) {
        io.to(socketId).emit("room:state", state);
      }
    }
  }

  server.all("/{*path}", (req, res) => handle(req, res));
  server.all("/", (req, res) => handle(req, res));

  httpServer.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`);
  });
});
