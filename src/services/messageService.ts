// FILE: src/services/messageService.ts
import SmsBridge from '@modules/sms-bridge';
import { MessageRow, SimIdentity } from '@/types';
import { AppError, toAppError } from '@/lib/errors';

export const messageService = {
  async listMessages(): Promise<MessageRow[]> {
    try {
      const rows = await SmsBridge.listMessages();
      return rows.map((r) => ({
        id: r.id,
        messageUuid: r.messageUuid,
        sender: r.sender,
        body: r.body,
        receivedAt: r.receivedAt,
        simId: r.simId as MessageRow['simId'],
        simSlot: r.simSlot as MessageRow['simSlot'],
        isRead: r.isRead,
        syncStatus: r.syncStatus,
        conversationId: r.conversationId,
      }));
    } catch (err) {
      throw toAppError(err);
    }
  },

  async getSimIdentities(): Promise<SimIdentity[]> {
    try {
      const sims = await SmsBridge.getSimIdentities();
      return sims.map((s) => ({
        id: s.id as SimIdentity['id'],
        slot: s.slot as SimIdentity['slot'],
        phoneNumber: s.phoneNumber ?? null,
        carrier: s.carrier ?? null,
        isLocal: s.isLocal,
        subscriptionId: s.subscriptionId ?? null,
      }));
    } catch (err) {
      throw new AppError('SIM_READ_FAILED', 'Could not read SIM identities', err);
    }
  },

  async markRead(messageId: string): Promise<void> {
    try {
      await SmsBridge.markMessageRead(messageId);
    } catch (err) {
      throw toAppError(err);
    }
  },
};