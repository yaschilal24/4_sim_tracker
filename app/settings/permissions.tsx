// FILE: app/settings/permissions.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { MessageSquare, Phone, Bell, ShieldCheck } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { colors } from '@/theme';

const ROWS = [
  { icon: MessageSquare, label: 'SMS access', desc: 'Required to receive messages', tone: 'amber' as const },
  { icon: Phone, label: 'Phone state', desc: 'Required to detect SIM slots', tone: 'amber' as const },
  { icon: Bell, label: 'Notifications', desc: 'Required for new-SMS alerts', tone: 'amber' as const },
  { icon: ShieldCheck, label: 'Default SMS role', desc: 'Optional — required for full default-SMS mode', tone: 'neutral' as const },
];

export default function Permissions() {
  return (
    <Screen padded>
      <Header showBack title="Permissions & role" />
      <Text className="text-text-secondary text-sm mb-4">
        FourSIM Monitor only requests what it needs. You can change permissions from the
        Android settings screen at any time.
      </Text>
      {ROWS.map((row) => {
        const Icon = row.icon;
        const isAmber = row.tone === 'amber';
        return (
          <View
            key={row.label}
            className="flex-row items-center bg-bg-card rounded-xl p-3 mb-2 border border-border-subtle"
          >
            <View className="w-9 h-9 rounded-lg bg-bg-secondary items-center justify-center mr-3">
              <Icon size={18} color={isAmber ? colors.accent.amber : colors.text.secondary} />
            </View>
            <View className="flex-1">
              <Text className="text-text-primary text-sm font-semibold">{row.label}</Text>
              <Text className="text-text-secondary text-xs mt-0.5">{row.desc}</Text>
            </View>
          </View>
        );
      })}
    </Screen>
  );
}