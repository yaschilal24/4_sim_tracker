// FILE: src/constants/index.ts
export const APP_NAME = 'FourSIM Monitor';
export const APP_VERSION = '1.0.0';

export const SIM_IDS = [1, 2, 3, 4] as const;

export const MAIN_SIM_SLOTS = { 0: 1, 1: 2 } as const;
export const HOME_SIM_SLOTS = { 0: 3, 1: 4 } as const;

export const MESSAGE_SYNC_STATUSES = ['pending', 'sent', 'acked', 'failed'] as const;

export const STORAGE_KEYS = {
  ONBOARDING_SEEN: '@foursim/onboarding_seen',
  DEVICE_ROLE: '@foursim/device_role',
  DEVICE_ID: '@foursim/device_id',
  PAIRING_ID: '@foursim/pairing_id',
} as const;

export const TAB_ROUTES = {
  dashboard: '/(tabs)',
  inbox: '/(tabs)/inbox',
  sims: '/(tabs)/sims',
  devices: '/(tabs)/devices',
  settings: '/(tabs)/settings',
} as const;

export const SYNC_INTERVAL_MS = 60_000;
export const HEARTBEAT_INTERVAL_MS = 30_000;
export const PAIRING_CODE_LENGTH = 6;