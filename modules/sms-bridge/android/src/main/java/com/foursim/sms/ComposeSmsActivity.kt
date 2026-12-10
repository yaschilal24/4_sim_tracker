// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/ComposeSmsActivity.kt
package com.foursim.sms

import android.app.Activity
import android.os.Bundle

/**
 * Stub activity so the app can receive ACTION_SENDTO intents for sms: / smsto: / mms: / mmsto:.
 * The full compose UI lives in the React Native app; this activity forwards the intent and exits.
 */
class ComposeSmsActivity : Activity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    finish()
  }
}