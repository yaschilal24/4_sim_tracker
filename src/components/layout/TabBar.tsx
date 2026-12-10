// FILE: src/components/layout/TabBar.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Home, Inbox, Smartphone, Link2, Settings } from 'lucide-react-native';
import { useRouter, usePathname } from 'expo-router';
import { colors } from '@/theme';
import { TAB_ROUTES } from '@/constants';

const TABS = [
  { key: 'dashboard', label: 'Home', icon: Home, route: TAB_ROUTES.dashboard },
  { key: 'inbox', label: 'Inbox', icon: Inbox, route: TAB_ROUTES.inbox },
  { key: 'sims', label: 'SIMs', icon: Smartphone, route: TAB_ROUTES.sims },
  { key: 'devices', label: 'Devices', icon: Link2, route: TAB_ROUTES.devices },
  { key: 'settings', label: 'Settings', icon: Settings, route: TAB_ROUTES.settings },
] as const;

export function TabBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View className="flex-row justify-around items-center bg-bg-secondary border-t border-border-subtle py-2">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = pathname === tab.route || pathname.startsWith(tab.route + '/');
        const color = active ? colors.accent.blueLight : colors.text.tertiary;
        return (
          <Pressable
            key={tab.key}
            onPress={() => router.replace(tab.route)}
            className="flex-1 items-center py-1"
            hitSlop={8}
          >
            <Icon size={22} color={color} />
            <Text className={`text-[10px] mt-1 ${active ? 'text-accent-blueLight font-semibold' : 'text-text-tertiary'}`}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}