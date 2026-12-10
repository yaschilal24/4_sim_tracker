// FILE: app/index.tsx
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '@/features/auth/useAuth';
import { STORAGE_KEYS, APP_NAME } from '@/constants';
import { colors } from '@/theme';
import { Loader } from '@/components/common/Loader';

export default function Splash() {
  const router = useRouter();
  const { session, loading } = useAuth();
  const [checkedOnboarding, setCheckedOnboarding] = useState(false);
  const [onboardingSeen, setOnboardingSeen] = useState(true);

  useEffect(() => {
    (async () => {
      const seen = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_SEEN);
      setOnboardingSeen(seen === 'true');
      setCheckedOnboarding(true);
    })();
  }, []);

  useEffect(() => {
    if (loading || !checkedOnboarding) return;
    const t = setTimeout(() => {
      if (!onboardingSeen) router.replace('/onboarding');
      else if (session) router.replace('/(tabs)');
      else router.replace('/(auth)/login');
    }, 600);
    return () => clearTimeout(t);
  }, [loading, checkedOnboarding, onboardingSeen, session, router]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg.primary }}>
      <View className="w-16 h-16 rounded-2xl bg-accent-blue items-center justify-center mb-6">
        <Text className="text-white text-3xl font-bold">4</Text>
      </View>
      <Text className="text-text-primary text-2xl font-bold">{APP_NAME}</Text>
      <Text className="text-text-secondary text-sm mt-1">Four SIMs. One private inbox.</Text>
      <View className="mt-8">
        <Loader />
      </View>
    </View>
  );
}