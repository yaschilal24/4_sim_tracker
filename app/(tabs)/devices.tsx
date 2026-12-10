// FILE: app/(tabs)/devices.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, Cloud, ChevronRight } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/common/Button';
import { DeviceCard } from '@/components/devices/DeviceCard';
import { usePairing } from '@/features/device-pairing/usePairing';
import { useSync } from '@/features/synchronization/useSync';
import { colors } from '@/theme';

export default function DevicesScreen() {
  const router = useRouter();
  const { devices, loading } = usePairing();
  const { syncState, triggerSync, retrying } = useSync();

  const allOnline = devices.length >= 2 && devices.every((d) => d.isOnline);

  return (
    <Screen scroll padded>
      <Header title="Devices & sync" large showBell />
      <Text className="text-text-secondary text-sm mb-4">
        Monitor the two phones linked to your account.
      </Text>

      <View
        className={`rounded-xl p-3 mb-4 border ${
          allOnline ? 'bg-accent-green/10 border-accent-green/30' : 'bg-accent-amber/10 border-accent-amber/30'
        }`}
      >
        <View className="flex-row items-center">
          {allOnline ? (
            <CheckCircle2 size={18} color={colors.accent.green} />
          ) : (
            <Cloud size={18} color={colors.accent.amber} />
          )}
          <Text className={`ml-2 text-sm font-semibold ${allOnline ? 'text-accent-green' : 'text-accent-amber'}`}>
            {allOnline ? 'Both phones connected' : 'HOME phone is offline'}
          </Text>
        </View>
        <Text className="text-text-secondary text-xs mt-1">
          {allOnline
            ? 'Last successful sync just now.'
            : `${syncState.pending} messages pending. Showing the last successful sync.`}
        </Text>
      </View>

      {devices.map((d) => (
        <DeviceCard key={d.id} device={d} />
      ))}

      <Pressable
        onPress={() => router.push('/sync-status')}
        className="flex-row items-center justify-between bg-bg-card rounded-xl p-3 border border-border-subtle mb-4"
      >
        <View className="flex-row items-center">
          <Cloud size={18} color={colors.text.secondary} />
          <View className="ml-3">
            <Text className="text-text-primary text-sm font-semibold">Offline sync queue</Text>
            <Text className="text-text-secondary text-xs mt-0.5">
              {syncState.pending === 0
                ? 'No messages waiting'
                : `${syncState.pending} pending · ${syncState.needsAttention} needs attention`}
            </Text>
          </View>
        </View>
        <ChevronRight size={18} color={colors.text.tertiary} />
      </Pressable>

      <Button label={retrying ? 'Syncing…' : 'Sync now'} onPress={triggerSync} loading={retrying} />
      <View className="h-3" />
      <Button
        label="Pair a device"
        variant="secondary"
        onPress={() => router.push('/pairing')}
        disabled={loading}
      />
    </Screen>
  );
}