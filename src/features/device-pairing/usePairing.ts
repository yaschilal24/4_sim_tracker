// FILE: src/features/device-pairing/usePairing.ts
import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { deviceService } from '@/services/deviceService';
import { STORAGE_KEYS } from '@/constants';
import { DeviceRecord, DeviceRole } from '@/types';
import { toAppError } from '@/lib/errors';

export function usePairing() {
  const [devices, setDevices] = useState<DeviceRecord[]>([]);
  const [code, setCode] = useState<string | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.DEVICE_ID);
      if (stored) setDeviceId(stored);
      try {
        const list = await deviceService.listDevices();
        setDevices(list);
      } catch {
        /* ignore */
      }
    })();
  }, []);

  const startPairing = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const role = ((await AsyncStorage.getItem(STORAGE_KEYS.DEVICE_ROLE)) as DeviceRole | null) ?? 'main';
      const result = await deviceService.createPairing(role);
      setDeviceId(result.deviceId);
      setCode(result.code);
      await AsyncStorage.setItem(STORAGE_KEYS.DEVICE_ID, result.deviceId);
      await AsyncStorage.setItem(STORAGE_KEYS.PAIRING_ID, result.pairingId);
    } catch (err) {
      setError(toAppError(err).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const submitCode = useCallback(async (c: string) => {
    setError(null);
    setLoading(true);
    try {
      await deviceService.verifyPairingCode(c);
      const list = await deviceService.listDevices();
      setDevices(list);
    } catch (err) {
      setError(toAppError(err).message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { devices, code, deviceId, loading, error, startPairing, submitCode };
}