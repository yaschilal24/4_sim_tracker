// FILE: app/messages/[id].tsx
import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { ConversationBubble } from '@/components/messages/ConversationBubble';
import { useInbox } from '@/features/inbox/useInbox';
import { Loader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';

export default function ConversationDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { messages, loading } = useInbox();

  const conversation = useMemo(
    () => messages.filter((m) => m.conversationId === id).sort((a, b) => a.receivedAt - b.receivedAt),
    [messages, id]
  );

  const sender = conversation[0]?.sender ?? 'Conversation';

  return (
    <Screen padded>
      <Header showBack title={sender} />
      {loading ? (
        <Loader label="Loading conversation…" />
      ) : conversation.length === 0 ? (
        <EmptyState title="No messages" description="This conversation has no messages yet." />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {conversation.map((m) => (
            <ConversationBubble key={m.id} message={m} />
          ))}
          <View className="h-6" />
        </ScrollView>
      )}
    </Screen>
  );
}