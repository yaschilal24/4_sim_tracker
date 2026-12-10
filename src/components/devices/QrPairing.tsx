// FILE: src/components/devices/QrPairing.tsx
import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { colors } from '@/theme';

interface Props {
  value: string;
  size?: number;
}

// Lightweight QR placeholder — replaced by react-native-qrcode-svg when added.
// Renders a deterministic grid derived from the pairing payload.
export function QrPairing({ value, size = 220 }: Props) {
  const cells = 21;
  const cellSize = size / cells;
  const hash = Array.from(value).reduce((a, c) => a + c.charCodeAt(0), 0);
  const rects: React.ReactElement[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const on = ((r * c + hash + r + c) % 3) === 0;
      if (on) {
        rects.push(
          <Rect
            key={`${r}-${c}`}
            x={c * cellSize}
            y={r * cellSize}
            width={cellSize}
            height={cellSize}
            fill={colors.text.primary}
          />
        );
      }
    }
  }
  return (
    <View className="items-center">
      <View className="p-3 bg-white rounded-2xl">
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <Rect x={0} y={0} width={size} height={size} fill="#FFFFFF" />
          {rects}
        </Svg>
      </View>
      <Text className="text-text-tertiary text-[10px] mt-2 text-center px-4">
        Scan from the other phone to establish an E2EE session
      </Text>
    </View>
  );
}