// FILE: src/features/inbox/useInbox.ts
import { useCallback, useEffect, useState } from 'react';
import { messageService } from '@/services/messageService';
import { MessageRow } from '@/types';
import { toAppError } from '@/lib/errors';
import { useAppState } from '@/hooks/useAppState';

export function useInbox() {
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const appState = useAppState();

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const rows = await messageService.listMessages();
      setMessages(rows);
    } catch (err) {
      setError(toAppError(err).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (appState === 'active') void refresh();
  }, [appState, refresh]);

  return { messages, loading, error, refresh };
}