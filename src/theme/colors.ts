// FILE: src/theme/colors.ts
export const colors = {
  bg: {
    primary: '#0B1220',
    secondary: '#111A2E',
    card: '#1A2438',
    elevated: '#1E293B',
  },
  text: {
    primary: '#F5F7FA',
    secondary: '#8B95A8',
    tertiary: '#5A6578',
    inverse: '#0B1220',
  },
  accent: {
    blue: '#1E4FD8',
    blueLight: '#3B82F6',
    green: '#4ADE80',
    amber: '#F59E0B',
    red: '#EF4444',
  },
  sim: {
    1: '#3B82F6',
    2: '#8B5CF6',
    3: '#10B981',
    4: '#F59E0B',
    unknown: '#6B7280',
  },
  status: {
    online: '#4ADE80',
    offline: '#8B95A8',
    pending: '#F59E0B',
    error: '#EF4444',
  },
  border: {
    subtle: '#1E293B',
    default: '#334155',
  },
} as const;

export type Colors = typeof colors;