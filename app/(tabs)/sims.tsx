// FILE: app/(tabs)/sims.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { SimCard } from '@/components/sim/SimCard';
import { useSims } from '@/features/sim-management/useSims';
import { Loader } from '@/components/common/Loader';

export default function SimsOverview() {
  const router = useRouter();
  const { sims, loading } = useSims();
  const local = sims.filter((s) => s.isLocal);
  const remote = sims.filter((s) => !s.isLocal);

  if (loading) return <Screen><Loader fullscreen label="Detecting SIMs…" /></Screen>;

  return (
    <Screen scroll padded>
      <Header title="Your four SIMs" large showBell />
      <Text className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-2">
        MAIN phone
      </Text>
      <View className="flex-row flex-wrap -m-1 mb-4">
        {local.map((s) => (
          <View key={s.id} className="w-1/2 p-1">
            <SimCard sim={s} lastSeen="Local" onPress={() => router.push(`/sims/${s.id}`)} />
          </View>
        ))}
      </View>
      <Text className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-2">
        HOME phone
      </Text>
      <View className="flex-row flex-wrap -m-1 mb-4">
        {remote.map((s) => (
          <View key={s.id} className="w-1/2 p-1">
            <SimCard sim={s} lastSeen="Synced" onPress={() => router.push(`/sims/${s.id}`)} />
          </View>
        ))}
      </View>
    </Screen>
  );
}