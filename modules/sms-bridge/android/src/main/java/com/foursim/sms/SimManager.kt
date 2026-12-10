// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SimManager.kt
package com.foursim.sms

import android.content.Context
import android.telephony.SubscriptionManager
import android.telephony.TelephonyManager
import android.os.Build

data class SimEntry(
  val id: Int,
  val slot: Int,
  val phoneNumber: String?,
  val carrier: String?,
  val isLocal: Boolean,
  val subscriptionId: Int?
)

class SimManager(private val context: Context) {
  fun getSims(): List<Map<String, Any?>> {
    val entries = mutableListOf<Map<String, Any?>>()
    val slots = try {
      val sm = context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE) as? SubscriptionManager
      sm?.activeSubscriptionInfoList ?: emptyList()
    } catch (t: Throwable) {
      emptyList()
    }

    val phoneConfig = PhoneConfig(context)
    for ((slotIndex, info) in slots.withIndex()) {
      val simId = phoneConfig.simIdForSlot(slotIndex)
      entries.add(mapOf(
        "id" to (simId ?: 0),
        "slot" to slotIndex,
        "phoneNumber" to (info.number?.takeIf { it.isNotBlank() }),
        "carrier" to info.carrierName?.toString(),
        "isLocal" to (simId != null && simId <= 2),
        "subscriptionId" to info.subscriptionId
      ))
    }

    if (entries.isEmpty()) {
      // Single-SIM or no permission: return four unknown entries.
      for (i in 1..4) {
        entries.add(mapOf(
          "id" to i,
          "slot" to if (i % 2 == 1) 0 else 1,
          "phoneNumber" to null,
          "carrier" to null,
          "isLocal" to (i <= 2),
          "subscriptionId" to null
        ))
      }
    }
    return entries
  }

  fun slotForSubscription(subscriptionId: Int): Int? {
    if (subscriptionId == -1) return null
    return try {
      val sm = context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE) as? SubscriptionManager
      val info = sm?.activeSubscriptionInfoList?.firstOrNull { it.subscriptionId == subscriptionId }
      if (info == null) null else {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) info.simSlotIndex else 0
      }
    } catch (t: Throwable) {
      null
    }
  }
}