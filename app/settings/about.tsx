// FILE: app/settings/about.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { APP_NAME, APP_VERSION } from '@/constants';

export default function About() {
  return (
    <Screen padded>
      <Header showBack title="About & help" />
      <View className="bg-bg-card rounded-2xl p-4 border border-border-subtle">
        <Text className="text-text-primary text-lg font-semibold">{APP_NAME}</Text>
        <Text className="text-text-secondary text-xs mt-1">Version {APP_VERSION}</Text>
        <Text className="text-text-secondary text-sm mt-3">
          FourSIM Monitor manages four SIM cards across two Android phones you own.
          Incoming SMS are stored locally in an encrypted database and synchronised
          end-to-end encrypted between MAIN and HOME.
        </Text>
      </View>
    </Screen>
  );
}