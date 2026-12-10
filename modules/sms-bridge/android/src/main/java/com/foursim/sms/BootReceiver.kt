// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/BootReceiver.kt
package com.foursim.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class BootReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    when (intent.action) {
      Intent.ACTION_BOOT_COMPLETED,
      Intent.ACTION_MY_PACKAGE_REPLACED -> {
        SyncWorker.enqueue(context)
      }
    }
  }
}