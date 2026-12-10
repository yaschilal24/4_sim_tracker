// FILE: src/components/sim/SimCard.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors } from '@/theme';
import { SimIdentity } from '@/types';
import { maskPhone } from '@/utils';

interface Props {
  sim: SimIdentity;
  lastSeen?: string;
  onPress?: () => void;
}

export function SimCard({ sim, lastSeen, onPress }: Props) {
  const color = colors.sim[sim.id];
  return (
    <Pressable
      onPress={onPress}
      className="bg-bg-card rounded-xl border border-border-subtle p-3 flex-1 m-1"
    >
      <View className="flex-row justify-between items-center mb-1">
        <View className="flex-row items-center">
          <View
            style={{ backgroundColor: `${color}33` }}
            className="w-6 h-6 rounded items-center justify-center mr-2"
          >
            <View style={{ backgroundColor: color }} className="w-2 h-2 rounded-full" />
          </View>
          <Text className="text-text-primary text-xs font-bold">SIM {sim.id}</Text>
        </View>
        <Text className="text-text-tertiary text-[9px] font-bold uppercase tracking-wide">
          {sim.isLocal ? 'MAIN · LOCAL' : 'HOME · REMOTE'}
        </Text>
      </View>
      <Text className="text-text-primary text-sm font-semibold mt-1">
        {maskPhone(sim.phoneNumber)}
      </Text>
      <Text className="text-text-secondary text-xs mt-0.5">
        {sim.carrier ?? 'Operator not reported'}
      </Text>
      {lastSeen ? (
        <Text className="text-text-tertiary text-[10px] mt-1">{lastSeen}</Text>
      ) : null}
    </Pressable>
  );
}