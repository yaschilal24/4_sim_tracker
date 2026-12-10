// FILE: app/(tabs)/_layout.tsx
import React from 'react';
import { View } from 'react-native';
import { Slot } from 'expo-router';
import { TabBar } from '@/components/layout/TabBar';
import { colors } from '@/theme';

export default function TabsLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg.primary }}>
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
      <TabBar />
    </View>
  );
}