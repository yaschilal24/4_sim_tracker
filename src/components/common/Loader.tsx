// FILE: src/components/common/Loader.tsx
import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { colors } from '@/theme';

interface Props {
  label?: string;
  fullscreen?: boolean;
}

export function Loader({ label, fullscreen = false }: Props) {
  return (
    <View
      className={`items-center justify-center ${fullscreen ? 'flex-1 bg-bg-primary' : 'py-6'}`}
    >
      <ActivityIndicator size="large" color={colors.accent.blueLight} />
      {label ? <Text className="text-text-secondary mt-3">{label}</Text> : null}
    </View>
  );
}