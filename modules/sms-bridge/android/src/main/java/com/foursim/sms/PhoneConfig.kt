// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/PhoneConfig.kt
package com.foursim.sms

import android.content.Context
import android.content.SharedPreferences

/**
 * Maps Android SIM slot (0 or 1) to a logical SIM id (1..4).
 * MAIN phone: slot 0 = SIM 1, slot 1 = SIM 2.
 * HOME phone: slot 0 = SIM 3, slot 1 = SIM 4.
 */
class PhoneConfig(private val context: Context) {
  private val prefs: SharedPreferences =
    context.getSharedPreferences("foursim_config", Context.MODE_PRIVATE)

  fun getRole(): String = prefs.getString("role", "main") ?: "main"

  fun setRole(role: String) {
    prefs.edit().putString("role", role).apply()
  }

  fun simIdForSlot(slot: Int?): Int? {
    if (slot == null || slot < 0) return null
    val role = getRole()
    return when {
      role == "main" && slot == 0 -> 1
      role == "main" && slot == 1 -> 2
      role == "home" && slot == 0 -> 3
      role == "home" && slot == 1 -> 4
      else -> null
    }
  }

  fun isLocal(simId: Int?): Boolean = simId != null && simId <= 2
}