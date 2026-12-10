// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/RespondViaMessageService.kt
package com.foursim.sms

import android.app.Service
import android.content.Intent
import android.os.IBinder
import android.telephony.SmsManager

/**
 * Required by Android when the app is the default SMS app (quick reply from
 * heads-up notification). Sends an SMS to the originating number.
 */
class RespondViaMessageService : Service() {
  override fun onBind(intent: Intent?): IBinder? = null

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    val recipients = intent?.data?.schemeSpecificPart
      ?.split(",")
      ?.filter { it.isNotBlank() }
      ?: emptyList()
    val body = intent?.getStringExtra(Intent.EXTRA_TEXT).orEmpty()
    if (recipients.isNotEmpty() && body.isNotEmpty()) {
      val sms = SmsManager.getDefault()
      for (r in recipients) {
        runCatching { sms.sendTextMessage(r, null, body, null, null) }
      }
    }
    stopSelf(startId)
    return START_NOT_STICKY
  }
}