// FILE: src/components/devices/DeviceCard.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Smartphone, Link2 } from 'lucide-react-native';
import { colors } from '@/theme';
import { DeviceRecord } from '@/types';
import { Badge } from '@/components/common/Badge';
import { formatRelativeDay } from '@/utils';

interface Props {
  device: DeviceRecord;
  onPress?: () => void;
}

export function DeviceCard({ device }: Props) {
  const isMain = device.role === 'main';
  return (
    <View className="bg-bg-card rounded-xl p-3 mb-2 border border-border-subtle">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-9 h-9 rounded-lg bg-bg-secondary items-center justify-center mr-3">
            {isMain ? (
              <Smartphone size={18} color={colors.accent.blueLight} />
            ) : (
              <Link2 size={18} color={colors.accent.green} />
            )}
          </View>
          <View className="flex-1">
            <Text className="text-text-primary text-sm font-semibold">
              {device.name}
            </Text>
            <Text className="text-text-secondary text-xs mt-0.5">
              {isMain ? 'This device · SIM 1 and SIM 2' : 'Remote device · SIM 3 and SIM 4'}
            </Text>
          </View>
        </View>
        {device.isOnline ? (
          <Badge label={isMain ? 'Local' : 'Online'} tone={isMain ? 'blue' : 'green'} />
        ) : (
          <Badge label="Offline" tone="amber" />
        )}
      </View>
      {device.lastSeenAt ? (
        <Text className="text-text-tertiary text-[10px] mt-2">
          Last seen {formatRelativeDay(device.lastSeenAt)}
        </Text>
      ) : null}
    </View>
  );
}