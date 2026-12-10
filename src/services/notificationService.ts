// FILE: src/services/notificationService.ts
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { colors } from '@/theme';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: true,
  }),
});

export const notificationService = {
  async requestPermission(): Promise<boolean> {
    if (Platform.OS !== 'android') return false;
    const settings = await Notifications.getPermissionsAsync();
    if (settings.granted) return true;
    const result = await Notifications.requestPermissionsAsync();
    return result.granted;
  },

  async notifyNewMessage(sender: string, preview: string): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `New SMS from ${sender}`,
        body: preview.length > 60 ? `${preview.slice(0, 59)}…` : preview,
        color: colors.accent.blueLight,
        data: { kind: 'sms' },
      },
      trigger: null,
    });
  },
};