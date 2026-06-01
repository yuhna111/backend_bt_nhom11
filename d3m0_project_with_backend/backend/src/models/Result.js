import crypto from "crypto";
import { getPool, query } from "../config/database.js";

class Result {
  static async createWithAnswers({ session, questions, answers, completionTime, status }) {
    const pool = getPool();
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const answerMap = new Map(
        (answers || []).map((answer) => [answer.questionId, answer.selectedAnswer])
      );

      let correctAnswers = 0;
      const totalQuestions = questions.length;
      const resultId = crypto.randomUUID();
      const answerRows = [];

      for (const question of questions) {
        const selectedRaw = answerMap.has(question.id) ? answerMap.get(question.id) : null;
        const selectedAnswer = selectedRaw === null || selectedRaw === undefined || selectedRaw === "" ? null : Number(selectedRaw);
        const correctAnswer = Number(question.correct_answer);
        const isCorrect = selectedAnswer !== null && selectedAnswer === correctAnswer;
        if (isCorrect) correctAnswers += 1;

        answerRows.push([
          crypto.randomUUID(),
          resultId,
          question.id,
          selectedAnswer,
          correctAnswer,
          isCorrect ? 1 : 0,
        ]);
      }

      const score = totalQuestions ? Number(((correctAnswers / totalQuestions) * 10).toFixed(2)) : 0;

      await connection.execute(
        `INSERT INTO exam_results
         (id, session_id, user_id, exam_id, score, correct_answers, total_questions, completion_time, submitted_at, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)`,
        [
          resultId,
          session.id,
          session.user_id,
          session.exam_id,
          score,
          correctAnswers,
          totalQuestions,
          Number(completionTime || 0),
          status || "completed",
        ]
      );

      for (const row of answerRows) {
        await connection.execute(
          `INSERT INTO result_answers
           (id, result_id, question_id, selected_answer, correct_answer, is_correct)
           VALUES (?, ?, ?, ?, ?, ?)`,
          row
        );
      }

      await connection.execute(
        "UPDATE exam_sessions SET status = ?, submitted_at = NOW() WHERE id = ?",
        [status || "completed", session.id]
      );

      await connection.commit();
      return this.findById(resultId);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const rows = await query(
      `SELECT
        r.*,
        u.name AS student_name,
        u.student_code,
        u.email,
        e.name AS exam_name,
        e.subject,
        e.duration
       FROM exam_results r
       JOIN users u ON u.id = r.user_id
       JOIN exams e ON e.id = r.exam_id
       WHERE r.id = ?
       LIMIT 1`,
      [id]
    );

    return rows[0] || null;
  }

  static async findAnswers(resultId) {
    return query(
      `SELECT
        ra.*,
        q.content,
        q.option_a,
        q.option_b,
        q.option_c,
        q.option_d,
        q.explanation
       FROM result_answers ra
       JOIN questions q ON q.id = ra.question_id
       WHERE ra.result_id = ?
       ORDER BY q.created_at ASC`,
      [resultId]
    );
  }

  static async findByUser(userId) {
    return query(
      `SELECT
        r.*,
        e.name AS exam_name,
        e.subject,
        e.exam_type,
        e.duration
       FROM exam_results r
       JOIN exams e ON e.id = r.exam_id
       WHERE r.user_id = ?
       ORDER BY r.submitted_at DESC`,
      [userId]
    );
  }

  static async findAll({ examId = "", userId = "", keyword = "" } = {}) {
    const params = [];
    let sql = `
      SELECT
        r.*,
        u.name AS student_name,
        u.student_code,
        u.email,
        e.name AS exam_name,
        e.subject
      FROM exam_results r
      JOIN users u ON u.id = r.user_id
      JOIN exams e ON e.id = r.exam_id
      WHERE 1 = 1
    `;

    if (examId) {
      sql += " AND r.exam_id = ?";
      params.push(examId);
    }

    if (userId) {
      sql += " AND r.user_id = ?";
      params.push(userId);
    }

    if (keyword) {
      sql += " AND (u.name LIKE ? OR u.student_code LIKE ? OR e.name LIKE ? OR e.subject LIKE ?)";
      const value = `%${keyword}%`;
      params.push(value, value, value, value);
    }

    sql += " ORDER BY r.submitted_at DESC";
    return query(sql, params);
  }
}

export default Result;
