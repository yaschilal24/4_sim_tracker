// FILE: app/(auth)/role.tsx
import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Smartphone, Home, Check } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/common/Button';
import { STORAGE_KEYS } from '@/constants';
import { colors } from '@/theme';
import { DeviceRole } from '@/types';

export default function RoleSelection() {
  const router = useRouter();
  const [role, setRole] = useState<DeviceRole | null>(null);

  const confirm = async () => {
    if (!role) return;
    await AsyncStorage.setItem(STORAGE_KEYS.DEVICE_ROLE, role);
    router.replace('/pairing');
  };

  return (
    <Screen padded>
      <Header showBack />
      <Text className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-2">
        Device setup
      </Text>
      <Text className="text-text-primary text-3xl font-bold mb-1">Set this phone's role</Text>
      <Text className="text-text-secondary text-sm mb-6">
        Choose the role for this phone. The other phone will need the opposite role.
      </Text>

      <RoleCard
        active={role === 'main'}
        icon={<Smartphone size={20} color={role === 'main' ? colors.accent.blueLight : colors.text.secondary} />}
        title="MAIN phone"
        subtitle="Manages all four inboxes"
        badge="SIM 1 and SIM 2"
        onPress={() => setRole('main')}
      />
      <View className="h-3" />
      <RoleCard
        active={role === 'home'}
        icon={<Home size={20} color={role === 'home' ? colors.accent.green : colors.text.secondary} />}
        title="HOME phone"
        subtitle="Captures SIM 3 and SIM 4, syncs to MAIN"
        badge="SIM 3 and SIM 4"
        onPress={() => setRole('home')}
      />

      <View className="mt-6">
        <Button label="Continue" onPress={confirm} disabled={!role} />
      </View>

      <View className="mt-6 bg-accent-green/10 rounded-xl p-3 border border-accent-green/20">
        <Text className="text-accent-green text-xs font-bold uppercase tracking-wide">
          Your devices stay in your control
        </Text>
        <Text className="text-text-secondary text-xs mt-1">
          You'll approve SMS access on each phone during setup.
        </Text>
      </View>
    </Screen>
  );
}

function RoleCard({
  active,
  icon,
  title,
  subtitle,
  badge,
  onPress,
}: {
  active: boolean;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  badge: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-2xl p-4 border ${
        active ? 'bg-bg-card border-accent-blueLight' : 'bg-bg-card border-border-subtle'
      }`}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-10 h-10 rounded-xl bg-bg-secondary items-center justify-center mr-3">
            {icon}
          </View>
          <View className="flex-1">
            <Text className="text-text-primary text-base font-semibold">{title}</Text>
            <Text className="text-text-secondary text-xs mt-0.5">{subtitle}</Text>
          </View>
        </View>
        {active ? (
          <View className="w-6 h-6 rounded-full bg-accent-blueLight items-center justify-center">
            <Check size={14} color="#fff" />
          </View>
        ) : null}
      </View>
      <Text className="text-text-tertiary text-[10px] font-bold uppercase tracking-wide mt-3">
        {badge}
      </Text>
    </Pressable>
  );
}