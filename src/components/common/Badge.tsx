// FILE: src/components/common/Badge.tsx
import React from 'react';
import { View, Text } from 'react-native';

type Tone = 'blue' | 'green' | 'amber' | 'red' | 'neutral';

interface Props {
  label: string;
  tone?: Tone;
}

const TONE_CLASSES: Record<Tone, { bg: string; text: string }> = {
  blue: { bg: 'bg-blue-500/15', text: 'text-blue-400' },
  green: { bg: 'bg-green-500/15', text: 'text-green-400' },
  amber: { bg: 'bg-amber-500/15', text: 'text-amber-400' },
  red: { bg: 'bg-red-500/15', text: 'text-red-400' },
  neutral: { bg: 'bg-bg-secondary', text: 'text-text-secondary' },
};

export function Badge({ label, tone = 'neutral' }: Props) {
  const t = TONE_CLASSES[tone];
  return (
    <View className={`px-2 py-0.5 rounded-full self-start ${t.bg}`}>
      <Text className={`text-[10px] font-bold uppercase tracking-wide ${t.text}`}>{label}</Text>
    </View>
  );
}