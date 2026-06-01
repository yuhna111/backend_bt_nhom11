export function publicQuestion(question) {
  if (!question) return question;

  const { correct_answer, explanation, ...safeQuestion } = question;
  return safeQuestion;
}

export function mapQuestionRow(row, includeAnswer = false) {
  if (!row) return row;

  const question = {
    id: row.id,
    examId: row.exam_id,
    text: row.content,
    options: [row.option_a, row.option_b, row.option_c, row.option_d],
  };

  if (includeAnswer) {
    question.correctAnswer = Number(row.correct_answer);
    question.explanation = row.explanation;
  }

  return question;
}

export function mapExamRow(row) {
  if (!row) return row;

  return {
    id: row.id,
    name: row.name,
    subject: row.subject,
    description: row.description,
    examType: row.exam_type,
    accessType: row.access_type,
    duration: Number(row.duration),
    questionCount: Number(row.question_count || row.actual_question_count || 0),
    startDate: row.start_time,
    endDate: row.end_time,
    status: row.status,
    participants: Number(row.participants || 0),
    avgScore: Number(row.avg_score || 0),
    completionRate: Number(row.completion_rate || 0),
  };
}

export function mapUserRow(row) {
  if (!row) return row;

  return {
    id: row.id,
    name: row.name,
    studentId: row.student_code,
    email: row.email,
    faculty: row.faculty,
    class: row.class_name,
    role: row.role,
    status: row.status,
    examsCompleted: Number(row.exams_completed || 0),
    avgScore: Number(row.avg_score || 0),
  };
}
