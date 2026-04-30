import type { Room, Participant, CardValue, RoomState } from "./types";

const rooms = new Map<string, Room>();

export function createRoom(id: string): Room {
  const room: Room = {
    id,
    participants: new Map(),
    revealed: false,
    adsEnabled: false,
    createdAt: Date.now(),
  };
  rooms.set(id, room);
  return room;
}

export function getRoom(id: string): Room | undefined {
  return rooms.get(id);
}

export function getOrCreateRoom(id: string): Room {
  return getRoom(id) ?? createRoom(id);
}

export function addParticipant(
  roomId: string,
  socketId: string,
  name: string
): Participant | null {
  const room = getRoom(roomId);
  if (!room) return null;

  const isAdmin = room.participants.size === 0;
  const participant: Participant = {
    id: socketId,
    name,
    vote: null,
    isAdmin,
  };
  room.participants.set(socketId, participant);
  return participant;
}

export function removeParticipant(
  roomId: string,
  socketId: string
): boolean {
  const room = getRoom(roomId);
  if (!room) return false;

  room.participants.delete(socketId);

  if (room.participants.size === 0) {
    rooms.delete(roomId);
    return true;
  }

  // Transfer admin if admin left
  const hasAdmin = Array.from(room.participants.values()).some((p) => p.isAdmin);
  if (!hasAdmin) {
    const first = room.participants.values().next().value;
    if (first) first.isAdmin = true;
  }

  return true;
}

export function setVote(
  roomId: string,
  socketId: string,
  value: CardValue | null
): boolean {
  const room = getRoom(roomId);
  if (!room || room.revealed) return false;

  const participant = room.participants.get(socketId);
  if (!participant) return false;

  participant.vote = value;
  return true;
}

export function revealVotes(roomId: string): boolean {
  const room = getRoom(roomId);
  if (!room) return false;

  room.revealed = true;
  return true;
}

export function hideVotes(roomId: string): boolean {
  const room = getRoom(roomId);
  if (!room) return false;

  room.revealed = false;
  return true;
}

export function resetVotes(roomId: string): boolean {
  const room = getRoom(roomId);
  if (!room) return false;

  room.revealed = false;
  for (const participant of room.participants.values()) {
    participant.vote = null;
  }
  return true;
}

export function toggleAds(roomId: string): boolean {
  const room = getRoom(roomId);
  if (!room) return false;
  room.adsEnabled = !room.adsEnabled;
  return room.adsEnabled;
}

export function getParticipantName(roomId: string, socketId: string): string {
  const room = getRoom(roomId);
  return room?.participants.get(socketId)?.name ?? "Someone";
}

export function getRoomState(roomId: string): RoomState | null {
  const room = getRoom(roomId);
  if (!room) return null;

  const participants = Array.from(room.participants.values()).map((p) => ({
    ...p,
    vote: room.revealed ? p.vote : p.vote !== null ? ("voted" as unknown as CardValue) : null,
  }));

  return {
    id: room.id,
    participants: room.revealed
      ? Array.from(room.participants.values())
      : participants,
    revealed: room.revealed,
    adsEnabled: room.adsEnabled,
  };
}

export function getRoomStateForSocket(
  roomId: string,
  socketId: string
): RoomState | null {
  const room = getRoom(roomId);
  if (!room) return null;

  const participants = Array.from(room.participants.values()).map((p) => ({
    ...p,
    vote:
      room.revealed || p.id === socketId
        ? p.vote
        : p.vote !== null
          ? ("voted" as unknown as CardValue)
          : null,
  }));

  return {
    id: room.id,
    participants,
    revealed: room.revealed,
    adsEnabled: room.adsEnabled,
  };
}

// Find which room a socket is in
const socketRoomMap = new Map<string, string>();

export function trackSocket(socketId: string, roomId: string): void {
  socketRoomMap.set(socketId, roomId);
}

export function untrackSocket(socketId: string): string | undefined {
  const roomId = socketRoomMap.get(socketId);
  socketRoomMap.delete(socketId);
  return roomId;
}
