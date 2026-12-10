// FILE: src/components/sim/SimBadge.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '@/theme';
import { SimId } from '@/types';

interface Props {
  simId: SimId | null;
  size?: 'sm' | 'md';
}

export function SimBadge({ simId, size = 'sm' }: Props) {
  if (!simId) {
    return (
      <View className="bg-bg-secondary px-2 py-0.5 rounded-full">
        <Text className="text-text-tertiary text-[10px] font-bold">UNKNOWN</Text>
      </View>
    );
  }
  const color = colors.sim[simId];
  return (
    <View
      style={{ backgroundColor: `${color}22` }}
      className={`rounded-full ${size === 'sm' ? 'px-2 py-0.5' : 'px-3 py-1'}`}
    >
      <Text
        style={{ color }}
        className={`font-bold ${size === 'sm' ? 'text-[10px]' : 'text-xs'}`}
      >
        SIM {simId}
      </Text>
    </View>
  );
}