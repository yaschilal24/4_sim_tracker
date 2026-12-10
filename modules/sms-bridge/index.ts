// // FILE: modules/sms-bridge/index.ts
// import { requireNativeModule } from 'expo-modules-core';

// export interface NativeMessage {
//   id: string;
//   messageUuid: string;
//   sender: string;
//   body: string;
//   receivedAt: number;
//   simId: number | null;
//   simSlot: number | null;
//   isRead: boolean;
//   syncStatus: 'pending' | 'sent' | 'acked' | 'failed';
//   conversationId: string;
// }

// export interface NativeSim {
//   id: number;
//   slot: number;
//   phoneNumber: string | null;
//   carrier: string | null;
//   isLocal: boolean;
//   subscriptionId: number | null;
// }

// export interface NativeSyncState {
//   pending: number;
//   needsAttention: number;
//   lastSuccessfulSync: number | null;
// }

// export interface NativeSession {
//   accessToken: string | null;
//   refreshToken: string | null;
//   deviceId: string | null;
// }

// interface SmsBridgeModule {
//   listMessages(): Promise<NativeMessage[]>;
//   getSimIdentities(): Promise<NativeSim[]>;
//   markMessageRead(id: string): Promise<void>;
//   getSyncState(): Promise<NativeSyncState>;
//   triggerSync(): Promise<void>;
//   storeSession(session: NativeSession): Promise<void>;
//   getSession(): Promise<NativeSession>;
//   clearSession(): Promise<void>;
//   isDefaultSmsApp(): Promise<boolean>;
//   requestDefaultSmsRole(): Promise<boolean>;
//   isEncryptionReady(): Promise<boolean>;
// }

// const SmsBridge = requireNativeModule<SmsBridgeModule>('SmsBridge');
// export default SmsBridge;

// FILE: modules/sms-bridge/index.ts
import { Platform } from 'react-native';
import { requireNativeModule } from 'expo-modules-core';

export interface NativeMessage {
  id: string;
  messageUuid: string;
  sender: string;
  body: string;
  receivedAt: number;
  simId: number | null;
  simSlot: number | null;
  isRead: boolean;
  syncStatus: 'pending' | 'sent' | 'acked' | 'failed';
  conversationId: string;
}

export interface NativeSim {
  id: number;
  slot: number;
  phoneNumber: string | null;
  carrier: string | null;
  isLocal: boolean;
  subscriptionId: number | null;
}

export interface NativeSyncState {
  pending: number;
  needsAttention: number;
  lastSuccessfulSync: number | null;
}

export interface NativeSession {
  accessToken: string | null;
  refreshToken: string | null;
  deviceId: string | null;
}

interface SmsBridgeModule {
  listMessages(): Promise<NativeMessage[]>;
  getSimIdentities(): Promise<NativeSim[]>;
  markMessageRead(id: string): Promise<void>;
  getSyncState(): Promise<NativeSyncState>;
  triggerSync(): Promise<void>;
  storeSession(session: NativeSession): Promise<void>;
  getSession(): Promise<NativeSession>;
  clearSession(): Promise<void>;
  isDefaultSmsApp(): Promise<boolean>;
  requestDefaultSmsRole(): Promise<boolean>;
  isEncryptionReady(): Promise<boolean>;
}

// Web Fallback: prevents the app from crashing in the browser
const WebFallback: SmsBridgeModule = {
  listMessages: async () => [],
  getSimIdentities: async () => [],
  markMessageRead: async () => {},
  getSyncState: async () => ({ pending: 0, needsAttention: 0, lastSuccessfulSync: null }),
  triggerSync: async () => {},
  storeSession: async () => {},
  getSession: async () => ({ accessToken: null, refreshToken: null, deviceId: null }),
  clearSession: async () => {},
  isDefaultSmsApp: async () => false,
  requestDefaultSmsRole: async () => false,
  isEncryptionReady: async () => false,
};

let SmsBridge: SmsBridgeModule;

if (Platform.OS === 'android') {
  // Only try to load the native module on Android
  SmsBridge = requireNativeModule<SmsBridgeModule>('SmsBridge');
} else {
  // Use the fake module on Web/iOS
  SmsBridge = WebFallback;
}

export default SmsBridge;