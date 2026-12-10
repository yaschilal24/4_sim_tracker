// FILE: src/components/common/Card.tsx
import React from 'react';
import { View, ViewProps } from 'react-native';

interface Props extends ViewProps {
  padded?: boolean;
  elevated?: boolean;
}

export function Card({ padded = true, elevated = false, className = '', children, ...rest }: Props) {
  return (
    <View
      className={`bg-bg-card rounded-2xl border border-border-subtle ${
        padded ? 'p-4' : ''
      } ${elevated ? 'shadow-lg' : ''} ${className}`}
      {...rest}
    >
      {children}
    </View>
  );
}