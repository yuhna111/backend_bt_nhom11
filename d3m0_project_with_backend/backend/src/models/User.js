import crypto from "crypto";
import { query } from "../config/database.js";

class User {
  static async findById(id) {
    const rows = await query("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);
    return rows[0] || null;
  }

  static async findByEmailOrStudentCode(identifier) {
    const rows = await query(
      "SELECT * FROM users WHERE email = ? OR student_code = ? LIMIT 1",
      [identifier, identifier]
    );
    return rows[0] || null;
  }

  static async findAllStudents({ keyword = "", status = "" } = {}) {
    const params = [];
    let sql = `
      SELECT
        u.*,
        COUNT(r.id) AS exams_completed,
        COALESCE(ROUND(AVG(r.score), 2), 0) AS avg_score
      FROM users u
      LEFT JOIN exam_results r ON r.user_id = u.id
      WHERE u.role = 'student'
    `;

    if (keyword) {
      sql += " AND (u.name LIKE ? OR u.email LIKE ? OR u.student_code LIKE ? OR u.class_name LIKE ?)";
      const value = `%${keyword}%`;
      params.push(value, value, value, value);
    }

    if (status) {
      sql += " AND u.status = ?";
      params.push(status);
    }

    sql += " GROUP BY u.id ORDER BY u.created_at DESC";
    return query(sql, params);
  }

  static async create(payload) {
    const id = payload.id || crypto.randomUUID();
    await query(
      `INSERT INTO users (id, name, student_code, email, password_hash, role, faculty, class_name, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        payload.name,
        payload.studentCode || null,
        payload.email,
        payload.passwordHash,
        payload.role || "student",
        payload.faculty || null,
        payload.className || null,
        payload.status || "active",
      ]
    );
    return this.findById(id);
  }

  static async update(id, payload) {
    const fields = [];
    const params = [];
    const map = {
      name: "name",
      studentCode: "student_code",
      email: "email",
      passwordHash: "password_hash",
      role: "role",
      faculty: "faculty",
      className: "class_name",
      status: "status",
    };

    Object.entries(map).forEach(([key, column]) => {
      if (payload[key] !== undefined) {
        fields.push(`${column} = ?`);
        params.push(payload[key]);
      }
    });

    if (!fields.length) return this.findById(id);

    params.push(id);
    await query(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, params);
    return this.findById(id);
  }

  static async delete(id) {
    await query("DELETE FROM users WHERE id = ? AND role = 'student'", [id]);
    return true;
  }
}

export default User;
