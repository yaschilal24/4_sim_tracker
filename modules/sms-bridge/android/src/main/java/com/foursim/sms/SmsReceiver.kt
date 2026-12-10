// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SmsReceiver.kt
package com.foursim.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.provider.Telephony
import android.util.Log

class SmsReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    if (intent.action != Telephony.Sms.Intents.SMS_RECEIVED_ACTION) return

    val messages = Telephony.Sms.Intents.getMessagesFromIntent(intent) ?: return
    if (messages.isEmpty()) return

    val phoneConfig = PhoneConfig(context)
    val simManager = SimManager(context)
    val subscriptionId = intent.getIntExtra("subscription", -1)
    val slot = simManager.slotForSubscription(subscriptionId)
    val simId = phoneConfig.simIdForSlot(slot)

    val grouped = groupMultipart(messages)
    val db = SmsDatabase.getInstance(context)
    val notificationManager = SmsNotificationManager(context)

    for (group in grouped) {
      val sender = group.sender
      val body = group.body
      val timestamp = group.timestamp
      val uuid = group.uuid
      val conversationId = sender

      val inserted = db.insertMessage(
        messageUuid = uuid,
        sender = sender,
        body = body,
        receivedAt = timestamp,
        simId = simId,
        simSlot = slot,
        conversationId = conversationId
      )

      if (inserted) {
        notificationManager.notifyNewMessage(sender, body, simId)
        SyncWorker.enqueue(context)
        Log.d(TAG, "Stored SMS on SIM ${simId ?: "unknown"} (slot ${slot ?: "?"})")
      }
    }
  }

  private data class Grouped(val sender: String, val body: String, val timestamp: Long, val uuid: String)

  private fun groupMultipart(messages: Array<android.telephony.SmsMessage>): List<Grouped> {
    val map = linkedMapOf<String, StringBuilder>()
    val meta = mutableMapOf<String, Grouped>()
    for (m in messages) {
      val originating = m.originatingAddress ?: "unknown"
      val key = "$originating-${m.timestampMillis}"
      val sb = map.getOrPut(key) { StringBuilder() }
      sb.append(m.messageBody ?: "")
      meta[key] = Grouped(
        sender = originating,
        body = sb.toString(),
        timestamp = m.timestampMillis,
        uuid = uuidFor(originating, m.timestampMillis)
      )
    }
    return meta.values.toList()
  }

  private fun uuidFor(sender: String, ts: Long): String {
    val raw = "$sender-$ts"
    return java.util.UUID.nameUUIDFromBytes(raw.toByteArray()).toString()
  }

  companion object {
    private const val TAG = "SmsReceiver"
  }
}