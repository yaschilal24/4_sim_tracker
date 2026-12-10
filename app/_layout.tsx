// FILE: app/_layout.tsx
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import '../global.css';
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { paperTheme } from '@/theme';
import { AuthProvider } from '@/features/auth/authContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider theme={paperTheme}>
          <AuthProvider>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#0B1220' },
                animation: 'fade',
              }}
            >
              <Stack.Screen name="index" />
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="pairing/index" />
              <Stack.Screen name="messages/[id]" />
              <Stack.Screen name="sims/[simId]" />
              <Stack.Screen name="search" />
              <Stack.Screen name="notifications" />
              <Stack.Screen name="sync-status" />
              <Stack.Screen name="settings/security" />
              <Stack.Screen name="settings/permissions" />
              <Stack.Screen name="settings/about" />
            </Stack>
          </AuthProvider>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}