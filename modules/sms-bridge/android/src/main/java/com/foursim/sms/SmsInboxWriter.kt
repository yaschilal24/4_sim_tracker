// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SmsInboxWriter.kt
package com.foursim.sms

import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.Telephony

/**
 * When the app is the default SMS app, every received SMS must be written to
 * the Telephony provider, otherwise other apps cannot see it and the OS will
 * reject the app as default.
 */
class SmsInboxWriter(private val context: Context) {
  fun writeToTelephony(intent: Intent) {
    val messages = Telephony.Sms.Intents.getMessagesFromIntent(intent) ?: return
    if (messages.isEmpty()) return

    val values = ContentValues().apply {
      put(Telephony.Sms.Inbox.ADDRESS, messages.first().originatingAddress ?: "unknown")
      put(Telephony.Sms.Inbox.BODY, messages.joinToString("") { it.messageBody ?: "" })
      put(Telephony.Sms.Inbox.DATE, messages.first().timestampMillis)
      put(Telephony.Sms.Inbox.READ, 0)
      put(Telephony.Sms.Inbox.SEEN, 0)
    }
    runCatching {
      context.contentResolver.insert(Uri.parse("content://sms/inbox"), values)
    }
  }
}