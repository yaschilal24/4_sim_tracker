// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/MmsDeliverReceiver.kt
package com.foursim.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

/**
 * Placeholder for WAP_PUSH_DELIVER. Required for default-SMS eligibility.
 * Full MMS retrieval requires additional negotiation; not implemented here.
 */
class MmsDeliverReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    // MMS delivery is intentionally not handled in v1. The receiver exists
    // so that the app is eligible for the default-SMS role when requested.
  }
}