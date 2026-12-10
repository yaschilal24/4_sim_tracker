// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SessionStore.kt
package com.foursim.sms

import android.content.Context

data class StoredSession(
  val accessToken: String?,
  val refreshToken: String?,
  val deviceId: String?
)

class SessionStore(private val context: Context) {
  private val crypto = CryptoManager(context)
  private val prefs = context.getSharedPreferences("foursim_session", Context.MODE_PRIVATE)

  fun save(accessToken: String?, refreshToken: String?, deviceId: String?) {
    val payload = listOf(accessToken ?: "", refreshToken ?: "", deviceId ?: "").joinToString("\n")
    val encrypted = crypto.encrypt(payload.toByteArray(Charsets.UTF_8))
    prefs.edit().putString(KEY, encrypted).apply()
  }

  fun load(): StoredSession {
    val encoded = prefs.getString(KEY, null) ?: return StoredSession(null, null, null)
    return try {
      val parts = String(crypto.decrypt(encoded), Charsets.UTF_8).split("\n")
      StoredSession(
        accessToken = parts.getOrNull(0)?.takeIf { it.isNotEmpty() },
        refreshToken = parts.getOrNull(1)?.takeIf { it.isNotEmpty() },
        deviceId = parts.getOrNull(2)?.takeIf { it.isNotEmpty() }
      )
    } catch (t: Throwable) {
      StoredSession(null, null, null)
    }
  }

  fun clear() {
    prefs.edit().clear().apply()
  }

  companion object {
    private const val KEY = "session_payload"
  }
}