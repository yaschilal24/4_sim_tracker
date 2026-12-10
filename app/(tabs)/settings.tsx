// FILE: app/(tabs)/settings.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Shield, KeyRound, Bell, Database, Info, ChevronRight } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { colors } from '@/theme';
import { useAuth } from '@/features/auth/useAuth';
import { Button } from '@/components/common/Button';

const ROWS = [
  { label: 'Privacy & security', icon: Shield, route: '/settings/security' },
  { label: 'Permissions', icon: KeyRound, route: '/settings/permissions' },
  { label: 'Notifications', icon: Bell, route: '/notifications' },
  { label: 'Backup & data', icon: Database, route: '/sync-status' },
  { label: 'About & help', icon: Info, route: '/settings/about' },
] as const;

export default function Settings() {
  const router = useRouter();
  const { signOut, session } = useAuth();

  return (
    <Screen scroll padded>
      <Header title="Settings" large showBell />
      <Text className="text-text-secondary text-xs mb-4">
        {session?.email ?? 'Signed in'}
      </Text>
      <View className="bg-bg-card rounded-2xl border border-border-subtle overflow-hidden">
        {ROWS.map((row, idx) => {
          const Icon = row.icon;
          return (
            <Pressable
              key={row.route}
              onPress={() => router.push(row.route as never)}
              className={`flex-row items-center justify-between px-4 py-3 ${
                idx !== ROWS.length - 1 ? 'border-b border-border-subtle' : ''
              }`}
            >
              <View className="flex-row items-center">
                <Icon size={18} color={colors.text.secondary} />
                <Text className="text-text-primary text-sm ml-3">{row.label}</Text>
              </View>
              <ChevronRight size={16} color={colors.text.tertiary} />
            </Pressable>
          );
        })}
      </View>
      <View className="h-6" />
      <Button label="Sign out" variant="danger" onPress={() => { void signOut(); router.replace('/(auth)/login'); }} />
    </Screen>
  );
}