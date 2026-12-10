// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SmsDeliverReceiver.kt
package com.foursim.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.provider.Telephony

/**
 * Handles SMS_DELIVER when FourSIM Monitor is the default SMS app.
 * Writes to the Telephony provider and delegates to SmsReceiver for storage.
 */
class SmsDeliverReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    if (intent.action != Telephony.Sms.Intents.SMS_DELIVER_ACTION) return
    SmsReceiver().onReceive(context, intent)
    SmsInboxWriter(context).writeToTelephony(intent)
  }
}