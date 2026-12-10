// FILE: src/theme/paperTheme.ts
import { MD3DarkTheme, MD3Theme } from 'react-native-paper';
import { colors } from './colors';

export const paperTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: colors.accent.blue,
    onPrimary: '#FFFFFF',
    secondary: colors.accent.blueLight,
    background: colors.bg.primary,
    surface: colors.bg.card,
    surfaceVariant: colors.bg.secondary,
    error: colors.accent.red,
    onBackground: colors.text.primary,
    onSurface: colors.text.primary,
    outline: colors.border.default,
  },
};