// FILE: src/features/dashboard/useDashboard.ts
import { useEffect, useState } from 'react';
import { useInbox } from '@/features/inbox/useInbox';
import { useSims } from '@/features/sim-management/useSims';
import { useSync } from '@/features/synchronization/useSync';
import { MessageRow } from '@/types';
import { formatTime } from '@/utils';

export function useDashboard() {
  const { messages, loading: inboxLoading } = useInbox();
  const { sims, loading: simsLoading } = useSims();
  const { syncState } = useSync();
  const [recent, setRecent] = useState<MessageRow[]>([]);

  useEffect(() => {
    setRecent(messages.slice(0, 5));
  }, [messages]);

  return {
    sims,
    loading: inboxLoading || simsLoading,
    totalMessages: messages.length,
    unread: messages.filter((m) => !m.isRead).length,
    lastSync: syncState.lastSuccessfulSync ? formatTime(syncState.lastSuccessfulSync) : null,
    recentMessages: recent,
  };
}