CREATE DATABASE IF NOT EXISTS online_exam_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE online_exam_db;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS result_answers;
DROP TABLE IF EXISTS exam_results;
DROP TABLE IF EXISTS exam_sessions;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS exams;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  student_code VARCHAR(30) UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
  faculty VARCHAR(120),
  class_name VARCHAR(80),
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE exams (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  description TEXT,
  exam_type ENUM('practice', 'midterm', 'final') NOT NULL DEFAULT 'midterm',
  access_type ENUM('free', 'scheduled') NOT NULL DEFAULT 'scheduled',
  duration INT NOT NULL DEFAULT 60,
  question_count INT NOT NULL DEFAULT 0,
  start_time DATETIME,
  end_time DATETIME,
  status ENUM('active', 'upcoming', 'ended') NOT NULL DEFAULT 'upcoming',
  created_by CHAR(36),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_exams_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE questions (
  id CHAR(36) PRIMARY KEY,
  exam_id CHAR(36) NOT NULL,
  content TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer TINYINT NOT NULL CHECK (correct_answer BETWEEN 0 AND 3),
  explanation TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_questions_exam FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE exam_sessions (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  exam_id CHAR(36) NOT NULL,
  started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,
  submitted_at DATETIME,
  status ENUM('in_progress', 'completed', 'timeout') NOT NULL DEFAULT 'in_progress',
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_sessions_exam FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE exam_results (
  id CHAR(36) PRIMARY KEY,
  session_id CHAR(36) NOT NULL UNIQUE,
  user_id CHAR(36) NOT NULL,
  exam_id CHAR(36) NOT NULL,
  score DECIMAL(4,2) NOT NULL DEFAULT 0,
  correct_answers INT NOT NULL DEFAULT 0,
  total_questions INT NOT NULL DEFAULT 0,
  completion_time INT NOT NULL DEFAULT 0,
  submitted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('completed', 'timeout') NOT NULL DEFAULT 'completed',
  CONSTRAINT fk_results_session FOREIGN KEY (session_id) REFERENCES exam_sessions(id) ON DELETE CASCADE,
  CONSTRAINT fk_results_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_results_exam FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE result_answers (
  id CHAR(36) PRIMARY KEY,
  result_id CHAR(36) NOT NULL,
  question_id CHAR(36) NOT NULL,
  selected_answer TINYINT NULL CHECK (selected_answer BETWEEN 0 AND 3),
  correct_answer TINYINT NOT NULL CHECK (correct_answer BETWEEN 0 AND 3),
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_result_answers_result FOREIGN KEY (result_id) REFERENCES exam_results(id) ON DELETE CASCADE,
  CONSTRAINT fk_result_answers_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_users_role_status ON users(role, status);
CREATE INDEX idx_exams_status_subject ON exams(status, subject);
CREATE INDEX idx_questions_exam ON questions(exam_id);
CREATE INDEX idx_sessions_user_exam ON exam_sessions(user_id, exam_id);
CREATE INDEX idx_results_user_exam ON exam_results(user_id, exam_id);
CREATE INDEX idx_results_submitted_at ON exam_results(submitted_at);
