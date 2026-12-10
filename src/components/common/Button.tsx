// FILE: src/components/common/Button.tsx
import React from 'react';
import { Pressable, Text, ActivityIndicator, PressableProps } from 'react-native';

interface Props extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
}

const VARIANTS = {
  primary: 'bg-accent-blue',
  secondary: 'bg-bg-card border border-border-subtle',
  ghost: 'bg-transparent',
  danger: 'bg-accent-red',
} as const;

const SIZES = {
  sm: 'py-2 px-4',
  md: 'py-3 px-5',
  lg: 'py-4 px-6',
} as const;

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = true,
  leftIcon,
  disabled,
  ...rest
}: Props) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={`flex-row items-center justify-center rounded-xl ${SIZES[size]} ${VARIANTS[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${isDisabled ? 'opacity-50' : 'active:opacity-80'}`}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <>
          {leftIcon}
          <Text
            className={`font-semibold ${
              variant === 'ghost' || variant === 'secondary' ? 'text-text-primary' : 'text-white'
            } ${leftIcon ? 'ml-2' : ''}`}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}