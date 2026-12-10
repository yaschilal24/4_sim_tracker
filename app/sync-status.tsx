// FILE: app/sync-status.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/common/Button';
import { useSync } from '@/features/synchronization/useSync';
import { formatRelativeDay } from '@/utils';

export default function SyncStatus() {
  const { syncState, triggerSync, retrying } = useSync();
  return (
    <Screen padded>
      <Header showBack title="Offline sync queue" />
      <View className="bg-bg-card rounded-xl p-4 border border-border-subtle mb-4">
        <Text className="text-text-primary text-sm font-semibold">
          {syncState.pending === 0 ? 'All messages synced' : `${syncState.pending} message(s) pending`}
        </Text>
        <Text className="text-text-secondary text-xs mt-1">
          Needs attention: {syncState.needsAttention}
        </Text>
        <Text className="text-text-secondary text-xs mt-1">
          Last successful sync: {formatRelativeDay(syncState.lastSuccessfulSync)}
        </Text>
      </View>
      <Button label={retrying ? 'Retrying…' : 'Retry sync'} onPress={triggerSync} loading={retrying} />
    </Screen>
  );
}