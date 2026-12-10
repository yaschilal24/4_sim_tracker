// FILE: src/features/sim-management/useSims.ts
import { useCallback, useEffect, useState } from 'react';
import { messageService } from '@/services/messageService';
import { SimIdentity } from '@/types';
import { SIM_IDS, MAIN_SIM_SLOTS, HOME_SIM_SLOTS } from '@/constants';
import { toAppError } from '@/lib/errors';

const FALLBACK_SIMS: SimIdentity[] = SIM_IDS.map((id) => ({
  id,
  slot: (id % 2 === 1 ? 0 : 1) as 0 | 1,
  phoneNumber: null,
  carrier: null,
  isLocal: id <= 2,
  subscriptionId: null,
}));

export function useSims() {
  const [sims, setSims] = useState<SimIdentity[]>(FALLBACK_SIMS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const native = await messageService.getSimIdentities();
      if (native.length === 4) {
        setSims(native);
      } else {
        const merged = FALLBACK_SIMS.map((f) => native.find((n) => n.id === f.id) ?? f);
        setSims(merged);
      }
    } catch (err) {
      setError(toAppError(err).message);
      setSims(FALLBACK_SIMS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    sims,
    loading,
    error,
    refresh,
    localSlots: MAIN_SIM_SLOTS,
    remoteSlots: HOME_SIM_SLOTS,
  };
}