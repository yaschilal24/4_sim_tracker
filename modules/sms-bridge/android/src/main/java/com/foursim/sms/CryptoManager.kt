// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/CryptoManager.kt
package com.foursim.sms

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import java.security.KeyStore
import java.util.Base64
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/**
 * Hardware-backed symmetric key for SQLCipher and for encrypting the auth session.
 * Public-key pairing and message envelope encryption live in a future phase; this
 * file intentionally exposes only the primitives used by the worker today.
 */
class CryptoManager(private val context: Context) {
  fun isReady(): Boolean = try {
    getOrCreateKey()
    true
  } catch (t: Throwable) {
    false
  }

  fun getOrCreateKey(): SecretKey {
    val ks = KeyStore.getInstance(ANDROID_KEYSTORE).apply { load(null) }
    val existing = ks.getEntry(KEY_ALIAS, null) as? KeyStore.SecretKeyEntry
    if (existing != null) return existing.secretKey

    val gen = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, ANDROID_KEYSTORE)
    gen.init(
      KeyGenParameterSpec.Builder(
        KEY_ALIAS,
        KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
      )
        .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
        .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
        .setKeySize(256)
        .build()
    )
    return gen.generateKey()
  }

  fun encrypt(plain: ByteArray): String {
    val cipher = Cipher.getInstance("AES/GCM/NoPadding")
    cipher.init(Cipher.ENCRYPT_MODE, getOrCreateKey())
    val iv = cipher.iv
    val ct = cipher.doFinal(plain)
    val packed = ByteArray(1 + iv.size + ct.size)
    packed[0] = iv.size.toByte()
    System.arraycopy(iv, 0, packed, 1, iv.size)
    System.arraycopy(ct, 0, packed, 1 + iv.size, ct.size)
    return Base64.getEncoder().encodeToString(packed)
  }

  fun decrypt(encoded: String): ByteArray {
    val packed = Base64.getDecoder().decode(encoded)
    val ivSize = packed[0].toInt()
    val iv = packed.copyOfRange(1, 1 + ivSize)
    val ct = packed.copyOfRange(1 + ivSize, packed.size)
    val cipher = Cipher.getInstance("AES/GCM/NoPadding")
    cipher.init(Cipher.DECRYPT_MODE, getOrCreateKey(), GCMParameterSpec(128, iv))
    return cipher.doFinal(ct)
  }

  companion object {
    private const val ANDROID_KEYSTORE = "AndroidKeyStore"
    private const val KEY_ALIAS = "foursim_master_key"
  }
}