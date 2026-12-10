// FILE: app/settings/security.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Shield, KeyRound, Lock, Fingerprint } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { colors } from '@/theme';
import { Badge } from '@/components/common/Badge';

const ROWS = [
  { icon: Shield, label: 'End-to-end encryption', value: 'AES-256-GCM', tone: 'green' as const },
  { icon: KeyRound, label: 'Key exchange', value: 'X25519 · HKDF', tone: 'green' as const },
  { icon: Lock, label: 'Local database', value: 'SQLCipher', tone: 'green' as const },
  { icon: Fingerprint, label: 'Biometric lock', value: 'Optional', tone: 'neutral' as const },
];

export default function Security() {
  return (
    <Screen padded>
      <Header showBack title="Privacy & security" />
      <Text className="text-text-secondary text-sm mb-4">
        Your messages are encrypted end-to-end. Only your paired phones hold the keys.
      </Text>
      <View className="bg-bg-card rounded-2xl border border-border-subtle overflow-hidden">
        {ROWS.map((row, idx) => {
          const Icon = row.icon;
          return (
            <View
              key={row.label}
              className={`flex-row items-center justify-between px-4 py-3 ${
                idx !== ROWS.length - 1 ? 'border-b border-border-subtle' : ''
              }`}
            >
              <View className="flex-row items-center">
                <Icon size={18} color={colors.text.secondary} />
                <Text className="text-text-primary text-sm ml-3">{row.label}</Text>
              </View>
              <Badge label={row.value} tone={row.tone} />
            </View>
          );
        })}
      </View>
    </Screen>
  );
}