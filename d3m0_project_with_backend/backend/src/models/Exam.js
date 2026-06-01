import crypto from "crypto";
import { query } from "../config/database.js";

const SELECT_EXAM_FIELDS = `
  e.*,
  COUNT(DISTINCT q.id) AS actual_question_count,
  COUNT(DISTINCT r.id) AS participants,
  COALESCE(ROUND(AVG(r.score), 2), 0) AS avg_score,
  COALESCE(ROUND(SUM(CASE WHEN r.status IN ('completed','timeout') THEN 1 ELSE 0 END) / NULLIF(COUNT(DISTINCT s.id), 0) * 100, 0), 0) AS completion_rate
`;

class Exam {
  static async findAll({ keyword = "", status = "", subject = "" } = {}) {
    const params = [];
    let sql = `
      SELECT ${SELECT_EXAM_FIELDS}
      FROM exams e
      LEFT JOIN questions q ON q.exam_id = e.id
      LEFT JOIN exam_sessions s ON s.exam_id = e.id
      LEFT JOIN exam_results r ON r.exam_id = e.id
      WHERE 1 = 1
    `;

    if (keyword) {
      sql += " AND (e.name LIKE ? OR e.subject LIKE ? OR e.description LIKE ?)";
      const value = `%${keyword}%`;
      params.push(value, value, value);
    }

    if (status) {
      sql += " AND e.status = ?";
      params.push(status);
    }

    if (subject) {
      sql += " AND e.subject = ?";
      params.push(subject);
    }

    sql += " GROUP BY e.id ORDER BY e.start_time DESC, e.created_at DESC";
    return query(sql, params);
  }

  static async findAvailable() {
    return this.findAll({});
  }

  static async findById(id) {
    const rows = await query(
      `SELECT ${SELECT_EXAM_FIELDS}
       FROM exams e
       LEFT JOIN questions q ON q.exam_id = e.id
       LEFT JOIN exam_sessions s ON s.exam_id = e.id
       LEFT JOIN exam_results r ON r.exam_id = e.id
       WHERE e.id = ?
       GROUP BY e.id
       LIMIT 1`,
      [id]
    );
    return rows[0] || null;
  }

  static async create(payload, createdBy) {
    const id = payload.id || crypto.randomUUID();
    await query(
      `INSERT INTO exams
       (id, name, subject, description, exam_type, access_type, duration, question_count, start_time, end_time, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        payload.name,
        payload.subject,
        payload.description || null,
        payload.examType || "midterm",
        payload.accessType || "scheduled",
        Number(payload.duration || 60),
        Number(payload.questionCount || 0),
        payload.startDate || payload.startTime || null,
        payload.endDate || payload.endTime || null,
        payload.status || "upcoming",
        createdBy || null,
      ]
    );
    return this.findById(id);
  }

  static async update(id, payload) {
    const map = {
      name: "name",
      subject: "subject",
      description: "description",
      examType: "exam_type",
      accessType: "access_type",
      duration: "duration",
      questionCount: "question_count",
      startDate: "start_time",
      startTime: "start_time",
      endDate: "end_time",
      endTime: "end_time",
      status: "status",
    };

    const fields = [];
    const params = [];

    Object.entries(map).forEach(([key, column]) => {
      if (payload[key] !== undefined) {
        if (fields.some((item) => item.startsWith(`${column} =`))) return;
        fields.push(`${column} = ?`);
        params.push(payload[key]);
      }
    });

    if (!fields.length) return this.findById(id);

    params.push(id);
    await query(`UPDATE exams SET ${fields.join(", ")} WHERE id = ?`, params);
    return this.findById(id);
  }

  static async delete(id) {
    await query("DELETE FROM exams WHERE id = ?", [id]);
    return true;
  }
}

export default Exam;
