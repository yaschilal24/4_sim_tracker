// FILE: app/sims/[simId].tsx
import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { MessageItem } from '@/components/messages/MessageItem';
import { EmptyState } from '@/components/common/EmptyState';
import { useInbox } from '@/features/inbox/useInbox';
import { SimId } from '@/types';
import { Loader } from '@/components/common/Loader';

export default function SimInbox() {
  const router = useRouter();
  const { simId } = useLocalSearchParams<{ simId: string }>();
  const numericSimId = Number(simId) as SimId;
  const { messages, loading } = useInbox();

  const filtered = useMemo(
    () => messages.filter((m) => m.simId === numericSimId),
    [messages, numericSimId]
  );

  return (
    <Screen padded>
      <Header showBack title={`SIM ${numericSimId} inbox`} />
      {loading ? (
        <Loader label="Loading messages…" />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No messages yet"
          description={`Messages received on SIM ${numericSimId} will appear here.`}
        />
      ) : (
        filtered.map((m) => (
          <MessageItem
            key={m.id}
            message={m}
            onPress={() => router.push(`/messages/${m.conversationId}`)}
          />
        ))
      )}
    </Screen>
  );
}