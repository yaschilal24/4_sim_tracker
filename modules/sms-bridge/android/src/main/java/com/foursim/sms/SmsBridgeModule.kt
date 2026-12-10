// FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SmsBridgeModule.kt
package com.foursim.sms

import android.content.Context
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.Promise
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.Executors

class SmsBridgeModule : Module() {
  private val executor = Executors.newSingleThreadExecutor()
  private val context: Context
    get() = requireNotNull(appContext.reactContext) { "No react context" }

  override fun definition() = ModuleDefinition {
    Name("SmsBridge")

    AsyncFunction("listMessages") { promise: Promise ->
      executor.execute {
        try {
          val db = SmsDatabase.getInstance(context)
          val messages = db.listMessages()
          val arr = JSONArray()
          for (m in messages) {
            arr.put(JSONObject().apply {
              put("id", m.id)
              put("messageUuid", m.messageUuid)
              put("sender", m.sender)
              put("body", m.body)
              put("receivedAt", m.receivedAt)
              put("simId", m.simId ?: JSONObject.NULL)
              put("simSlot", m.simSlot ?: JSONObject.NULL)
              put("isRead", m.isRead)
              put("syncStatus", m.syncStatus)
              put("conversationId", m.conversationId)
            })
          }
          promise.resolve(arr.toList())
        } catch (t: Throwable) {
          promise.reject("LIST_MESSAGES_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("getSimIdentities") { promise: Promise ->
      executor.execute {
        try {
          val sims = SimManager(context).getSims()
          promise.resolve(sims)
        } catch (t: Throwable) {
          promise.reject("GET_SIMS_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("markMessageRead") { id: String, promise: Promise ->
      executor.execute {
        try {
          SmsDatabase.getInstance(context).markRead(id)
          promise.resolve(null)
        } catch (t: Throwable) {
          promise.reject("MARK_READ_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("getSyncState") { promise: Promise ->
      executor.execute {
        try {
          val state = SmsDatabase.getInstance(context).getSyncState()
          promise.resolve(JSONObject().apply {
            put("pending", state.pending)
            put("needsAttention", state.needsAttention)
            put("lastSuccessfulSync", state.lastSuccessfulSync ?: JSONObject.NULL)
          }.let {
            mapOf(
              "pending" to state.pending,
              "needsAttention" to state.needsAttention,
              "lastSuccessfulSync" to state.lastSuccessfulSync
            )
          })
        } catch (t: Throwable) {
          promise.reject("GET_SYNC_STATE_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("triggerSync") { promise: Promise ->
      executor.execute {
        try {
          SyncWorker.enqueue(context)
          promise.resolve(null)
        } catch (t: Throwable) {
          promise.reject("SYNC_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("storeSession") { session: Map<String, Any?>, promise: Promise ->
      executor.execute {
        try {
          SessionStore(context).save(
            accessToken = session["accessToken"] as? String,
            refreshToken = session["refreshToken"] as? String,
            deviceId = session["deviceId"] as? String
          )
          promise.resolve(null)
        } catch (t: Throwable) {
          promise.reject("STORE_SESSION_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("getSession") { promise: Promise ->
      executor.execute {
        try {
          val s = SessionStore(context).load()
          promise.resolve(mapOf(
            "accessToken" to s.accessToken,
            "refreshToken" to s.refreshToken,
            "deviceId" to s.deviceId
          ))
        } catch (t: Throwable) {
          promise.reject("GET_SESSION_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("clearSession") { promise: Promise ->
      executor.execute {
        try {
          SessionStore(context).clear()
          promise.resolve(null)
        } catch (t: Throwable) {
          promise.reject("CLEAR_SESSION_FAILED", t.message, t)
        }
      }
    }

    AsyncFunction("isDefaultSmsApp") { promise: Promise ->
      promise.resolve(DefaultSmsHelper.isDefault(context))
    }

    AsyncFunction("requestDefaultSmsRole") { promise: Promise ->
      promise.resolve(DefaultSmsHelper.canRequestRole(context))
    }

    AsyncFunction("isEncryptionReady") { promise: Promise ->
      executor.execute {
        try {
          promise.resolve(CryptoManager(context).isReady())
        } catch (t: Throwable) {
          promise.reject("CRYPTO_CHECK_FAILED", t.message, t)
        }
      }
    }
  }
}