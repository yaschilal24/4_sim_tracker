// FILE: src/services/syncService.ts
import SmsBridge from '@modules/sms-bridge';
import { SyncState } from '@/types';
import { toAppError } from '@/lib/errors';

export const syncService = {
  async getSyncState(): Promise<SyncState> {
    try {
      const s = await SmsBridge.getSyncState();
      return {
        pending: s.pending,
        needsAttention: s.needsAttention,
        lastSuccessfulSync: s.lastSuccessfulSync,
      };
    } catch (err) {
      throw toAppError(err);
    }
  },

  async triggerSync(): Promise<void> {
    try {
      await SmsBridge.triggerSync();
    } catch (err) {
      throw toAppError(err);
    }
  },
};