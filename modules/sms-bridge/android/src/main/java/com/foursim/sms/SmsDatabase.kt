 // FILE: modules/sms-bridge/android/src/main/java/com/foursim/sms/SmsDatabase.kt
package com.foursim.sms

import android.content.Context
import net.sqlcipher.database.SQLiteDatabase
import net.sqlcipher.database.SQLiteOpenHelper
import java.util.UUID

data class StoredMessage(
  val id: String,
  val messageUuid: String,
  val sender: String,
  val body: String,
  val receivedAt: Long,
  val simId: Int?,
  val simSlot: Int?,
  val isRead: Boolean,
  val syncStatus: String,
  val conversationId: String
)

data class SyncSnapshot(val pending: Int, val needsAttention: Int, val lastSuccessfulSync: Long?)

class SmsDatabase private constructor(context: Context) : SQLiteOpenHelper(context, DB_NAME, null, DB_VERSION) {
  override fun onCreate(db: SQLiteDatabase) {
    db.execSQL(
      """
      CREATE TABLE messages (
        id TEXT PRIMARY KEY,
        message_uuid TEXT NOT NULL UNIQUE,
        sender TEXT NOT NULL,
        body TEXT NOT NULL,
        received_at INTEGER NOT NULL,
        sim_id INTEGER,
        sim_slot INTEGER,
        is_read INTEGER NOT NULL DEFAULT 0,
        sync_status TEXT NOT NULL DEFAULT 'pending',
        conversation_id TEXT NOT NULL
      )
      """.trimIndent()
    )
    db.execSQL("CREATE INDEX idx_messages_conversation ON messages(conversation_id, received_at DESC)")
    db.execSQL("CREATE INDEX idx_messages_sync ON messages(sync_status)")
    db.execSQL("CREATE INDEX idx_messages_sim ON messages(sim_id)")
  }

  override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
    // v1 → nothing to migrate yet
  }

  fun insertMessage(
    messageUuid: String,
    sender: String,
    body: String,
    receivedAt: Long,
    simId: Int?,
    simSlot: Int?,
    conversationId: String
  ): Boolean {
    val db = writableDatabase
    val exists = db.rawQuery(
      "SELECT 1 FROM messages WHERE message_uuid = ? LIMIT 1",
      arrayOf(messageUuid)
    ).use { it.moveToFirst() }
    if (exists) return false

    val id = UUID.randomUUID().toString()
    db.execSQL(
      "INSERT INTO messages (id, message_uuid, sender, body, received_at, sim_id, sim_slot, is_read, sync_status, conversation_id) VALUES (?,?,?,?,?,?,?,0,'pending',?)",
      arrayOf(id, messageUuid, sender, body, receivedAt, simId, simSlot, conversationId)
    )
    return true
  }

  fun listMessages(): List<StoredMessage> {
    val list = mutableListOf<StoredMessage>()
    readableDatabase.rawQuery(
      "SELECT id, message_uuid, sender, body, received_at, sim_id, sim_slot, is_read, sync_status, conversation_id FROM messages ORDER BY received_at DESC",
      null
    ).use { c ->
      while (c.moveToNext()) {
        list.add(
          StoredMessage(
            id = c.getString(0),
            messageUuid = c.getString(1),
            sender = c.getString(2),
            body = c.getString(3),
            receivedAt = c.getLong(4),
            simId = if (c.isNull(5)) null else c.getInt(5),
            simSlot = if (c.isNull(6)) null else c.getInt(6),
            isRead = c.getInt(7) == 1,
            syncStatus = c.getString(8),
            conversationId = c.getString(9)
          )
        )
      }
    }
    return list
  }

  fun markRead(id: String) {
    writableDatabase.execSQL("UPDATE messages SET is_read = 1 WHERE id = ?", arrayOf(id))
  }

  fun pendingForSync(limit: Int): List<StoredMessage> {
    val list = mutableListOf<StoredMessage>()
    readableDatabase.rawQuery(
      "SELECT id, message_uuid, sender, body, received_at, sim_id, sim_slot, is_read, sync_status, conversation_id FROM messages WHERE sync_status IN ('pending','failed') ORDER BY received_at ASC LIMIT ?",
      arrayOf(limit.toString())
    ).use { c ->
      while (c.moveToNext()) {
        list.add(
          StoredMessage(
            id = c.getString(0),
            messageUuid = c.getString(1),
            sender = c.getString(2),
            body = c.getString(3),
            receivedAt = c.getLong(4),
            simId = if (c.isNull(5)) null else c.getInt(5),
            simSlot = if (c.isNull(6)) null else c.getInt(6),
            isRead = c.getInt(7) == 1,
            syncStatus = c.getString(8),
            conversationId = c.getString(9)
          )
        )
      }
    }
    return list
  }

  fun updateSyncStatus(id: String, status: String) {
    writableDatabase.execSQL("UPDATE messages SET sync_status = ? WHERE id = ?", arrayOf(status, id))
  }

  fun markSynced(id: String) {
    writableDatabase.execSQL("UPDATE messages SET sync_status = 'acked' WHERE id = ?", arrayOf(id))
  }

  fun getSyncState(): SyncSnapshot {
    var pending = 0
    var needsAttention = 0
    readableDatabase.rawQuery(
      "SELECT sync_status, COUNT(*) FROM messages GROUP BY sync_status",
      null
    ).use { c ->
      while (c.moveToNext()) {
        val status = c.getString(0)
        val count = c.getInt(1)
        when (status) {
          "pending" -> pending += count
          "sent" -> pending += count
          "failed" -> needsAttention += count
        }
      }
    }
    val last = readableDatabase.rawQuery(
      "SELECT MAX(received_at) FROM messages WHERE sync_status = 'acked'",
      null
    ).use { c -> if (c.moveToFirst() && !c.isNull(0)) c.getLong(0) else null }
    return SyncSnapshot(pending, needsAttention, last)
  }

  companion object {
    private const val DB_NAME = "foursim.db"
    private const val DB_VERSION = 1

    @Volatile private var instance: SmsDatabase? = null

    fun getInstance(context: Context): SmsDatabase =
      instance ?: synchronized(this) {
        instance ?: SmsDatabase(context.applicationContext).also { instance = it }
      }
  }
}