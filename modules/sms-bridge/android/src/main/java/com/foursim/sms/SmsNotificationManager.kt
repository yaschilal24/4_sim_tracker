// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SmsNotificationManager.kt
package com.foursim.sms

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.core.app.NotificationCompat

class SmsNotificationManager(private val context: Context) {
  private val manager =
    context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

  init {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      manager.createNotificationChannel(
        NotificationChannel(CHANNEL_ID, "Incoming SMS", NotificationManager.IMPORTANCE_HIGH).apply {
          description = "Notifications for messages received on your SIMs"
        }
      )
    }
  }

  fun notifyNewMessage(sender: String, body: String, simId: Int?) {
    val title = if (simId != null) "New SMS on SIM $simId" else "New SMS"
    val preview = if (body.length > 80) body.substring(0, 79) + "…" else body
    val notification = NotificationCompat.Builder(context, CHANNEL_ID)
      .setSmallIcon(android.R.drawable.ic_dialog_email)
      .setContentTitle(title)
      .setContentText("From $sender: $preview")
      .setPriority(NotificationCompat.PRIORITY_HIGH)
      .setAutoCancel(true)
      .build()
    manager.notify(sender.hashCode(), notification)
  }

  companion object {
    private const val CHANNEL_ID = "sms_incoming"
  }
}