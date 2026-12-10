// FILE: src/components/messages/SearchBar.tsx
import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { colors } from '@/theme';

interface Props {
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = 'Search messages…' }: Props) {
  return (
    <View className="flex-row items-center bg-bg-card rounded-xl px-3 py-2 border border-border-subtle mb-3">
      <Search size={18} color={colors.text.tertiary} />
      <TextInput
        className="flex-1 ml-2 text-text-primary text-sm py-1"
        placeholder={placeholder}
        placeholderTextColor={colors.text.tertiary}
        value={value}
        onChangeText={onChangeText}
      />
      {value ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8}>
          <X size={16} color={colors.text.tertiary} />
        </Pressable>
      ) : null}
    </View>
  );
}