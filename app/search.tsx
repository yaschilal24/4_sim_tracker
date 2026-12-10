// FILE: app/search.tsx
import React, { useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { SearchBar } from '@/components/messages/SearchBar';
import { MessageItem } from '@/components/messages/MessageItem';
import { EmptyState } from '@/components/common/EmptyState';
import { useInbox } from '@/features/inbox/useInbox';

export default function SearchScreen() {
  const router = useRouter();
  const { messages } = useInbox();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    return messages.filter(
      (m) => m.sender.toLowerCase().includes(q) || m.body.toLowerCase().includes(q)
    );
  }, [messages, query]);

  return (
    <Screen padded>
      <Header showBack title="Search messages" />
      <SearchBar value={query} onChangeText={setQuery} placeholder="Search sender or message…" />
      {results.length === 0 ? (
        <EmptyState
          title={query.length < 2 ? 'Start typing…' : 'No messages found'}
          description={query.length < 2 ? 'Enter at least 2 characters.' : 'Try a different query.'}
        />
      ) : (
        results.map((m) => (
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