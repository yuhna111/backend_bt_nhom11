import crypto from "crypto";
import { query } from "../config/database.js";

class Question {
  static async findByExamId(examId) {
    return query("SELECT * FROM questions WHERE exam_id = ? ORDER BY created_at ASC", [examId]);
  }

  static async findById(id) {
    const rows = await query("SELECT * FROM questions WHERE id = ? LIMIT 1", [id]);
    return rows[0] || null;
  }

  static async create(examId, payload) {
    const id = payload.id || crypto.randomUUID();
    const options = payload.options || [];

    await query(
      `INSERT INTO questions
       (id, exam_id, content, option_a, option_b, option_c, option_d, correct_answer, explanation)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        examId,
        payload.text || payload.content,
        payload.optionA || options[0],
        payload.optionB || options[1],
        payload.optionC || options[2],
        payload.optionD || options[3],
        Number(payload.correctAnswer ?? payload.correct_answer ?? 0),
        payload.explanation || null,
      ]
    );
    return this.findById(id);
  }

  static async update(id, payload) {
    const options = payload.options || [];
    const data = {
      content: payload.text ?? payload.content,
      option_a: payload.optionA ?? options[0],
      option_b: payload.optionB ?? options[1],
      option_c: payload.optionC ?? options[2],
      option_d: payload.optionD ?? options[3],
      correct_answer: payload.correctAnswer ?? payload.correct_answer,
      explanation: payload.explanation,
    };

    const fields = [];
    const params = [];

    Object.entries(data).forEach(([column, value]) => {
      if (value !== undefined) {
        fields.push(`${column} = ?`);
        params.push(value);
      }
    });

    if (!fields.length) return this.findById(id);

    params.push(id);
    await query(`UPDATE questions SET ${fields.join(", ")} WHERE id = ?`, params);
    return this.findById(id);
  }

  static async delete(id) {
    await query("DELETE FROM questions WHERE id = ?", [id]);
    return true;
  }
}

export default Question;
