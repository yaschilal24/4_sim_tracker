// FILE: app/onboarding.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Shield, Lock, Smartphone } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/common/Button';
import { STORAGE_KEYS } from '@/constants';
import { colors } from '@/theme';

export default function Onboarding() {
  const router = useRouter();

  const finish = async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_SEEN, 'true');
    router.replace('/(auth)/register');
  };

  return (
    <Screen padded>
      <View className="flex-1 justify-between py-8">
        <View className="mt-8">
          <View className="w-14 h-14 rounded-2xl bg-accent-blue/20 items-center justify-center mb-6">
            <Smartphone size={26} color={colors.accent.blueLight} />
          </View>
          <Text className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-3">
            FourSIM Monitor
          </Text>
          <Text className="text-text-primary text-4xl font-bold leading-tight">
            Two phones.{'\n'}One inbox.
          </Text>
          <Text className="text-text-secondary text-base mt-4">
            Read messages from all four SIMs on your main phone.
          </Text>
        </View>

        <View>
          <Feature icon={<Smartphone size={18} color={colors.accent.blueLight} />} title="Your main phone" subtitle="SIM 1 and SIM 2, plus synced SMS" />
          <Feature icon={<Lock size={18} color={colors.accent.blueLight} />} title="Your home phone" subtitle="SIM 3 and SIM 4, securely synced" />
          <Feature icon={<Shield size={18} color={colors.accent.green} />} title="Only for devices you own" subtitle="Both phones must approve the pairing." />
          <View className="mt-6">
            <Button label="Create account" onPress={finish} />
          </View>
          <View className="mt-3">
            <Button label="Log in" variant="secondary" onPress={() => router.replace('/(auth)/login')} />
          </View>
        </View>
      </View>
    </Screen>
  );
}

function Feature({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <View className="flex-row items-start bg-bg-card rounded-xl p-3 mb-2 border border-border-subtle">
      <View className="w-8 h-8 rounded-lg bg-bg-secondary items-center justify-center mr-3">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-text-primary text-sm font-semibold">{title}</Text>
        <Text className="text-text-secondary text-xs mt-0.5">{subtitle}</Text>
      </View>
    </View>
  );
}