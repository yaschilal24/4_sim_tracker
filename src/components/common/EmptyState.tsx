// FILE: src/components/common/EmptyState.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Inbox } from 'lucide-react-native';
import { colors } from '@/theme';

interface Props {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, icon, action }: Props) {
  return (
    <View className="items-center justify-center py-16 px-6">
      <View className="mb-4">{icon ?? <Inbox size={40} color={colors.text.tertiary} />}</View>
      <Text className="text-text-primary text-lg font-semibold text-center">{title}</Text>
      {description ? (
        <Text className="text-text-secondary text-sm text-center mt-2">{description}</Text>
      ) : null}
      {action ? <View className="mt-6 w-full">{action}</View> : null}
    </View>
  );
}