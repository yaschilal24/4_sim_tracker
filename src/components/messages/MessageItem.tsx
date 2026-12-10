// FILE: src/components/messages/MessageItem.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MessageSquare, Check, CheckCheck } from 'lucide-react-native';
import { colors } from '@/theme';
import { MessageRow } from '@/types';
import { SimBadge } from '@/components/sim/SimBadge';
import { formatRelativeDay, truncate } from '@/utils';

interface Props {
  message: MessageRow;
  onPress?: () => void;
}

export function MessageItem({ message, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-bg-card rounded-xl p-3 mb-2 flex-row items-start border border-border-subtle active:opacity-80"
    >
      <View className="w-10 h-10 rounded-lg bg-bg-secondary items-center justify-center mr-3">
        {message.syncStatus === 'acked' ? (
          <CheckCheck size={18} color={colors.accent.green} />
        ) : message.syncStatus === 'sent' ? (
          <Check size={18} color={colors.text.secondary} />
        ) : (
          <MessageSquare size={18} color={colors.text.secondary} />
        )}
      </View>
      <View className="flex-1">
        <View className="flex-row justify-between items-center">
          <Text className="text-text-primary text-sm font-semibold flex-1" numberOfLines={1}>
            {message.sender}
          </Text>
          <Text className="text-text-tertiary text-[10px] ml-2">
            {formatRelativeDay(message.receivedAt)}
          </Text>
        </View>
        <Text className="text-text-secondary text-xs mt-0.5" numberOfLines={2}>
          {truncate(message.body, 80)}
        </Text>
        <View className="flex-row items-center mt-1.5">
          <SimBadge simId={message.simId} />
          {!message.isRead ? <View className="w-1.5 h-1.5 rounded-full bg-accent-blueLight ml-2" /> : null}
        </View>
      </View>
    </Pressable>
  );
}