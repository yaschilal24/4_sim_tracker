// FILE: app/(tabs)/index.tsx
import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, ChevronRight } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { SimCard } from '@/components/sim/SimCard';
import { MessageItem } from '@/components/messages/MessageItem';
import { useDashboard } from '@/features/dashboard/useDashboard';
import { colors } from '@/theme';
import { formatCount } from '@/utils';
import { Loader } from '@/components/common/Loader';

export default function Dashboard() {
  const router = useRouter();
  const { sims, totalMessages, unread, lastSync, recentMessages, loading } = useDashboard();

  if (loading) return <Screen><Loader fullscreen label="Loading your inbox…" /></Screen>;

  return (
    <Screen scroll edges={['top']}>
      <View className="flex-row justify-between items-center py-4">
        <View className="flex-row items-center">
          <View className="w-9 h-9 rounded-lg bg-accent-blue items-center justify-center mr-2">
            <Text className="text-white text-base font-bold">4</Text>
          </View>
          <Text className="text-text-primary text-lg font-semibold">FourSIM Monitor</Text>
        </View>
        <Pressable onPress={() => router.push('/notifications')} hitSlop={12}>
          <Bell size={22} color={colors.text.primary} />
        </Pressable>
      </View>

      <View className="bg-bg-secondary rounded-2xl p-4 mb-5">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-text-secondary text-[10px] font-bold uppercase tracking-widest">
            Your private inbox
          </Text>
          <View className="flex-row items-center">
            <View className="w-1.5 h-1.5 rounded-full bg-accent-green mr-1" />
            <Text className="text-accent-green text-[10px] font-bold">Up to date</Text>
          </View>
        </View>
        <Text className="text-text-primary text-3xl font-bold mb-3">All SIMs in sync</Text>
        <View className="flex-row justify-between">
          <Stat label="Total messages" value={formatCount(totalMessages)} />
          <Stat label="Unread" value={String(unread)} />
          <Stat label="Last HOME sync" value={lastSync ?? '—'} />
        </View>
      </View>

      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-text-primary text-lg font-semibold">Your SIMs</Text>
        <Pressable onPress={() => router.push('/(tabs)/sims')} className="flex-row items-center">
          <Text className="text-accent-blueLight text-xs font-semibold">View all</Text>
          <ChevronRight size={14} color={colors.accent.blueLight} />
        </Pressable>
      </View>

      <View className="flex-row flex-wrap -m-1 mb-4">
        {sims.map((s) => (
          <View key={s.id} className="w-1/2 p-1">
            <SimCard sim={s} lastSeen={s.isLocal ? 'Local' : 'Synced'} onPress={() => router.push(`/sims/${s.id}`)} />
          </View>
        ))}
      </View>

      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-text-primary text-lg font-semibold">Recent conversations</Text>
        <Pressable onPress={() => router.push('/(tabs)/inbox')} className="flex-row items-center">
          <Text className="text-accent-blueLight text-xs font-semibold">Open inbox</Text>
          <ChevronRight size={14} color={colors.accent.blueLight} />
        </Pressable>
      </View>

      <View>
        {recentMessages.length === 0 ? (
          <Text className="text-text-tertiary text-sm py-6 text-center">
            No messages yet. Incoming SMS will appear here.
          </Text>
        ) : (
          recentMessages.slice(0, 5).map((m) => (
            <MessageItem key={m.id} message={m} onPress={() => router.push(`/messages/${m.conversationId}`)} />
          ))
        )}
      </View>
      <View className="h-6" />
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1">
      <Text className="text-text-primary text-2xl font-bold">{value}</Text>
      <Text className="text-text-tertiary text-[10px] mt-0.5">{label}</Text>
    </View>
  );
}