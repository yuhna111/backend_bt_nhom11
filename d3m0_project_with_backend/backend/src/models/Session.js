import crypto from "crypto";
import { query } from "../config/database.js";

class Session {
  static async create(userId, examId, durationMinutes) {
    const id = crypto.randomUUID();
    await query(
      `INSERT INTO exam_sessions (id, user_id, exam_id, started_at, expires_at, status)
       VALUES (?, ?, ?, NOW(), DATE_ADD(NOW(), INTERVAL ? MINUTE), 'in_progress')`,
      [id, userId, examId, Number(durationMinutes || 60)]
    );
    return this.findById(id);
  }

  static async findById(id) {
    const rows = await query("SELECT * FROM exam_sessions WHERE id = ? LIMIT 1", [id]);
    return rows[0] || null;
  }

  static async markSubmitted(id, status = "completed") {
    await query(
      "UPDATE exam_sessions SET status = ?, submitted_at = NOW() WHERE id = ?",
      [status, id]
    );
    return this.findById(id);
  }
}

export default Session;
