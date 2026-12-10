// FILE: src/types/index.ts
export type DeviceRole = 'main' | 'home';

export type SimId = 1 | 2 | 3 | 4;

export type SimSlot = 0 | 1;

export interface SimIdentity {
  id: SimId;
  slot: SimSlot;
  phoneNumber: string | null;
  carrier: string | null;
  isLocal: boolean;
  subscriptionId: number | null;
}

export interface MessageRow {
  id: string;
  messageUuid: string;
  sender: string;
  body: string;
  receivedAt: number;
  simId: SimId | null;
  simSlot: SimSlot | null;
  isRead: boolean;
  syncStatus: 'pending' | 'sent' | 'acked' | 'failed';
  conversationId: string;
}

export interface ConversationRow {
  id: string;
  sender: string;
  lastMessage: string;
  lastReceivedAt: number;
  unreadCount: number;
  simId: SimId | null;
  simSlot: SimSlot | null;
}

export interface DeviceRecord {
  id: string;
  name: string;
  role: DeviceRole;
  publicKey: string;
  lastSeenAt: number | null;
  isOnline: boolean;
  revoked: boolean;
}

export interface PairingState {
  pairingId: string | null;
  code: string | null;
  role: DeviceRole | null;
  verified: boolean;
}

export interface Profile {
  id: string;
  email: string;
  createdAt: string;
}

export interface SyncState {
  pending: number;
  needsAttention: number;
  lastSuccessfulSync: number | null;
}

export interface AuthSession {
  userId: string;
  email: string;
  accessToken: string;
}