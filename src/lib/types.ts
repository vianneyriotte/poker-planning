export const CARD_VALUES = [
  "?",
  "☕",
  "0",
  "0.5",
  "1",
  "2",
  "3",
  "5",
  "8",
  "13",
  "20",
  "40",
  "100",
] as const;

export type CardValue = (typeof CARD_VALUES)[number];

export interface Participant {
  id: string;
  name: string;
  vote: CardValue | null;
  isAdmin: boolean;
}

export interface Room {
  id: string;
  participants: Map<string, Participant>;
  revealed: boolean;
  adsEnabled: boolean;
  createdAt: number;
}

export interface RoomState {
  id: string;
  participants: Participant[];
  revealed: boolean;
  adsEnabled: boolean;
}

// Socket.io events
export interface ServerToClientEvents {
  "room:state": (state: RoomState) => void;
  "room:not-found": () => void;
  "room:notification": (message: string) => void;
}

export interface ClientToServerEvents {
  "room:join": (roomId: string, name: string) => void;
  "room:vote": (roomId: string, value: CardValue | null) => void;
  "room:reveal": (roomId: string) => void;
  "room:hide": (roomId: string) => void;
  "room:reset": (roomId: string) => void;
  "room:toggle-ads": (roomId: string) => void;
}
