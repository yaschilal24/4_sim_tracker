// FILE: src/components/messages/ConversationBubble.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { MessageRow } from '@/types';
import { SimBadge } from '@/components/sim/SimBadge';
import { formatTime } from '@/utils';

interface Props {
  message: MessageRow;
  isOwn?: boolean;
}

export function ConversationBubble({ message, isOwn = false }: Props) {
  return (
    <View className={`mb-3 ${isOwn ? 'items-end' : 'items-start'}`}>
      <View
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
          isOwn ? 'bg-accent-blue' : 'bg-bg-card border border-border-subtle'
        }`}
      >
        <Text className={`text-sm ${isOwn ? 'text-white' : 'text-text-primary'}`}>
          {message.body}
        </Text>
      </View>
      <View className="flex-row items-center mt-1 px-1">
        <SimBadge simId={message.simId} />
        <Text className="text-text-tertiary text-[10px] ml-2">
          {formatTime(message.receivedAt)}
        </Text>
      </View>
    </View>
  );
}