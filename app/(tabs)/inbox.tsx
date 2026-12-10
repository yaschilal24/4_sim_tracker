// FILE: app/(tabs)/inbox.tsx
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { SearchBar } from '@/components/messages/SearchBar';
import { MessageItem } from '@/components/messages/MessageItem';
import { EmptyState } from '@/components/common/EmptyState';
import { useInbox } from '@/features/inbox/useInbox';
import { Loader } from '@/components/common/Loader';

export default function UnifiedInbox() {
  const router = useRouter();
  const { messages, loading } = useInbox();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return messages;
    const q = query.toLowerCase();
    return messages.filter(
      (m) => m.sender.toLowerCase().includes(q) || m.body.toLowerCase().includes(q)
    );
  }, [messages, query]);

  return (
    <Screen padded>
      <Header title="Unified inbox" large showBell />
      <SearchBar value={query} onChangeText={setQuery} />
      {loading ? (
        <Loader label="Loading messages…" />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={query ? 'No results' : 'No messages yet'}
          description={query ? 'Try another search.' : 'Incoming SMS will appear here.'}
        />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {filtered.map((m) => (
            <MessageItem
              key={m.id}
              message={m}
              onPress={() => router.push(`/messages/${m.conversationId}`)}
            />
          ))}
        </ScrollView>
      )}
    </Screen>
  );
}