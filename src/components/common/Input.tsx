// FILE: src/components/common/Input.tsx
import React, { forwardRef, useState } from 'react';
import { TextInput, TextInputProps, Text, View, Pressable } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

interface Props extends TextInputProps {
  label?: string;
  error?: string | null;
  leftIcon?: React.ReactNode;
  secureToggle?: boolean;
}

export const Input = forwardRef<TextInput, Props>(function Input(
  { label, error, leftIcon, secureToggle, secureTextEntry, ...rest },
  ref
) {
  const [revealed, setRevealed] = useState(false);
  const showToggle = !!secureToggle;
  const isSecure = secureTextEntry && !revealed;

  return (
    <View className="w-full mb-3">
      {label ? (
        <Text className="text-text-secondary text-xs font-semibold mb-1.5 uppercase tracking-wide">
          {label}
        </Text>
      ) : null}
      <View
        className={`flex-row items-center rounded-xl bg-bg-card border px-4 ${
          error ? 'border-accent-red' : 'border-border-subtle'
        }`}
      >
        {leftIcon ? <View className="mr-2">{leftIcon}</View> : null}
        <TextInput
          ref={ref}
          className="flex-1 py-3 text-text-primary text-base"
          placeholderTextColor="#5A6578"
          secureTextEntry={isSecure}
          {...rest}
        />
        {showToggle ? (
          <Pressable onPress={() => setRevealed((v) => !v)} hitSlop={8}>
            {revealed ? (
              <EyeOff size={18} color="#8B95A8" />
            ) : (
              <Eye size={18} color="#8B95A8" />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? <Text className="text-accent-red text-xs mt-1">{error}</Text> : null}
    </View>
  );
});