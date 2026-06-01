import { query } from "../config/database.js";

class Stats {
  static async overview() {
    const [userStats] = await query(`
      SELECT
        COUNT(*) AS total_students,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_students
      FROM users
      WHERE role = 'student'
    `);

    const [examStats] = await query(`
      SELECT
        COUNT(*) AS total_exams,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_exams,
        SUM(CASE WHEN status = 'upcoming' THEN 1 ELSE 0 END) AS upcoming_exams,
        SUM(CASE WHEN status = 'ended' THEN 1 ELSE 0 END) AS ended_exams
      FROM exams
    `);

    const [resultStats] = await query(`
      SELECT
        COUNT(*) AS total_submissions,
        COALESCE(ROUND(AVG(score), 2), 0) AS avg_score,
        COALESCE(ROUND(AVG(completion_time), 2), 0) AS avg_completion_time
      FROM exam_results
    `);

    return { ...userStats, ...examStats, ...resultStats };
  }

  static async monthly() {
    return query(`
      SELECT
        DATE_FORMAT(submitted_at, 'T%m/%Y') AS month,
        COUNT(*) AS participants,
        COALESCE(ROUND(AVG(score), 2), 0) AS avgScore
      FROM exam_results
      GROUP BY YEAR(submitted_at), MONTH(submitted_at)
      ORDER BY YEAR(submitted_at), MONTH(submitted_at)
    `);
  }
}

export default Stats;
