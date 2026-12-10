// FILE: src/features/synchronization/useSync.ts
import { useCallback, useEffect, useState } from 'react';
import { syncService } from '@/services/syncService';
import { SyncState } from '@/types';
import { toAppError } from '@/lib/errors';
import { SYNC_INTERVAL_MS } from '@/constants';
import { useInterval } from '@/hooks/useInterval';

const initial: SyncState = { pending: 0, needsAttention: 0, lastSuccessfulSync: null };

export function useSync() {
  const [syncState, setSyncState] = useState<SyncState>(initial);
  const [retrying, setRetrying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const state = await syncService.getSyncState();
      setSyncState(state);
    } catch (err) {
      setError(toAppError(err).message);
    }
  }, []);

  const triggerSync = useCallback(async () => {
    setRetrying(true);
    setError(null);
    try {
      await syncService.triggerSync();
      await refresh();
    } catch (err) {
      setError(toAppError(err).message);
    } finally {
      setRetrying(false);
    }
  }, [refresh]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useInterval(() => {
    void refresh();
  }, SYNC_INTERVAL_MS);

  return { syncState, retrying, error, refresh, triggerSync };
}