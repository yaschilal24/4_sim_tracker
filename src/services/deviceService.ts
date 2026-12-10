// FILE: src/services/deviceService.ts
import { supabase } from '@/lib/supabase';
import { AuthError, toAppError } from '@/lib/errors';
import { DeviceRecord, DeviceRole } from '@/types';

interface CreatePairingResult {
  deviceId: string;
  pairingId: string;
  code: string;
}

export const deviceService = {
  async createPairing(role: DeviceRole): Promise<CreatePairingResult> {
    try {
      const { data, error } = await supabase.rpc('create_device_pairing', { p_role: role });
      if (error) throw new AuthError(error.message, error);
      const row = Array.isArray(data) ? data[0] : data;
      if (!row) throw new AuthError('No pairing returned');
      return {
        deviceId: row.device_id as string,
        pairingId: row.pairing_id as string,
        code: row.code as string,
      };
    } catch (err) {
      throw toAppError(err);
    }
  },

  async verifyPairingCode(code: string): Promise<void> {
    try {
      const { error } = await supabase.rpc('verify_pairing_code', { p_code: code });
      if (error) throw new AuthError(error.message, error);
    } catch (err) {
      throw toAppError(err);
    }
  },

  async listDevices(): Promise<DeviceRecord[]> {
    try {
      const { data, error } = await supabase
        .from('devices')
        .select('id, name, role, public_key, last_seen_at, is_online, revoked')
        .eq('revoked', false);
      if (error) throw new AuthError(error.message, error);
      return (data ?? []).map((row) => ({
        id: row.id as string,
        name: row.name as string,
        role: row.role as DeviceRole,
        publicKey: row.public_key as string,
        lastSeenAt: row.last_seen_at ? new Date(row.last_seen_at).getTime() : null,
        isOnline: Boolean(row.is_online),
        revoked: Boolean(row.revoked),
      }));
    } catch (err) {
      throw toAppError(err);
    }
  },

  async revoke(deviceId: string): Promise<void> {
    try {
      const { error } = await supabase.rpc('revoke_device', { p_device_id: deviceId });
      if (error) throw new AuthError(error.message, error);
    } catch (err) {
      throw toAppError(err);
    }
  },
};