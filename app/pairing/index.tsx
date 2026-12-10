// FILE: app/pairing/index.tsx
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { QrPairing } from '@/components/devices/QrPairing';
import { usePairing } from '@/features/device-pairing/usePairing';
import { getErrorMessage } from '@/lib/errors';
import { validatePairingCode } from '@/lib/validation';

export default function PairingScreen() {
  const router = useRouter();
  const { code, deviceId, startPairing, submitCode, loading, error } = usePairing();
  const [input, setInput] = useState('');
  const [localErr, setLocalErr] = useState<string | null>(null);

  const handleStart = async () => {
    try {
      await startPairing();
    } catch {
      /* handled by hook */
    }
  };

  const handleSubmit = async () => {
    try {
      const c = validatePairingCode(input);
      setLocalErr(null);
      await submitCode(c);
      router.replace('/(tabs)');
    } catch (err) {
      setLocalErr(getErrorMessage(err));
    }
  };

  return (
    <Screen scroll padded>
      <Header showBack title="Pair with your other phone" />
      <Text className="text-text-secondary text-sm mb-6">
        Both phones must be signed in to the same account. Scan the QR or enter the code
        shown on your other phone.
      </Text>

      {deviceId ? (
        <View className="items-center mb-6">
          <QrPairing value={deviceId} />
          {code ? (
            <View className="mt-4 items-center">
              <Text className="text-text-tertiary text-xs uppercase tracking-widest mb-1">
                Pairing code
              </Text>
              <Text className="text-text-primary text-3xl font-bold tracking-widest">
                {code}
              </Text>
            </View>
          ) : null}
        </View>
      ) : (
        <Button label="Generate pairing code" onPress={handleStart} loading={loading} />
      )}

      <View className="h-8" />
      <Text className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-2">
        Or enter the code from the other phone
      </Text>
      <Input
        label="6-digit code"
        value={input}
        onChangeText={setInput}
        keyboardType="number-pad"
        maxLength={6}
        placeholder="000000"
        error={localErr}
      />
      {error ? <Text className="text-accent-red text-xs mb-2">{error}</Text> : null}
      <Button
        label="Confirm pairing"
        onPress={handleSubmit}
        loading={loading}
        disabled={input.length !== 6}
      />
      <Button
        label="Skip for now"
        variant="ghost"
        onPress={() => router.replace('/(tabs)')}
        style={{ marginTop: 8 }}
      />
    </Screen>
  );
}