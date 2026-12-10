// FILE: app/notifications.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { EmptyState } from '@/components/common/EmptyState';
import { useSync } from '@/features/synchronization/useSync';
import { CheckCircle2, Cloud } from 'lucide-react-native';
import { colors } from '@/theme';

export default function NotificationsScreen() {
  const { syncState } = useSync();
  const items = [
    { label: 'SMS sync completed', tone: colors.accent.green, icon: CheckCircle2, time: 'Just now' },
    { label: `New SMS on SIM 3`, tone: colors.accent.blueLight, icon: Cloud, time: '09:41' },
    { label: `New SMS on SIM 4`, tone: colors.accent.blueLight, icon: Cloud, time: '09:41' },
  ];

  return (
    <Screen padded>
      <Header showBack title="Notifications" />
      <Text className="text-text-secondary text-sm mb-4">
        Recent activity across your devices.
      </Text>
      {syncState.pending > 0 ? (
        <Text className="text-accent-amber text-xs mb-3">
          {syncState.pending} message(s) pending sync.
        </Text>
      ) : null}
      {items.map((it, idx) => {
        const Icon = it.icon;
        return (
          <View key={idx} className="flex-row items-center bg-bg-card rounded-xl p-3 mb-2 border border-border-subtle">
            <Icon size={18} color={it.tone} />
            <View className="flex-1 ml-3">
              <Text className="text-text-primary text-sm font-semibold">{it.label}</Text>
              <Text className="text-text-tertiary text-[10px] mt-0.5">{it.time}</Text>
            </View>
          </View>
        );
      })}
      {items.length === 0 ? <EmptyState title="No notifications" /> : null}
    </Screen>
  );
}