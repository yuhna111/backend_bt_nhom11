import { useState } from "react";
import {
  Database, Server, Code2, GitCompare, BookOpen,
  ChevronDown, ChevronRight, Copy, Check,
  Layers, ArrowRight, Table, Cpu, ShieldCheck,
  FileText, Users, BarChart2, Lock, Zap, Clock,
  CheckCircle2, XCircle, AlertCircle, Terminal
} from "lucide-react";

/* ─────────────────────── helpers ─────────────────────── */
function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  const map: Record<string, string> = {
    GET: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    POST: "bg-green-500/20 text-green-300 border-green-500/30",
    PUT: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    DELETE: "bg-red-500/20 text-red-300 border-red-500/30",
    PATCH: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    auth: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    user: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    exam: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    result: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    stat: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    admin: "bg-red-500/20 text-red-300 border-red-500/30",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs border ${map[color] || "bg-gray-500/20 text-gray-300 border-gray-500/30"}`} style={{ fontWeight: 700 }}>
      {children}
    </span>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="p-1.5 rounded transition-all"
      style={{ color: copied ? "#4ade80" : "rgba(255,255,255,0.35)" }}
      title="Copy code"
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

function CodeBlock({ code, language = "javascript" }: { code: string; language?: string }) {
  const keywords = ["const", "let", "var", "function", "return", "if", "else", "async", "await",
    "try", "catch", "new", "class", "extends", "import", "export", "from", "default",
    "require", "module", "throw", "for", "of", "in", "true", "false", "null", "undefined",
    "WHERE", "SELECT", "FROM", "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE",
    "TABLE", "PRIMARY", "KEY", "NOT", "NULL", "FOREIGN", "REFERENCES", "INDEX", "AUTO_INCREMENT",
    "UNIQUE", "DEFAULT", "VARCHAR", "INT", "TEXT", "DATETIME", "DECIMAL", "ENUM", "JOIN", "ON",
    "AND", "OR", "ORDER", "BY", "GROUP", "LIMIT", "ALTER", "ADD", "CONSTRAINT",
  ];
  return (
    <div className="rounded-xl overflow-hidden" style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="flex items-center justify-between px-4 py-2" style={{ background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>{language}</span>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 overflow-x-auto text-sm" style={{ fontFamily: "'Fira Code', 'Cascadia Code', monospace", lineHeight: 1.7 }}>
        <code style={{ color: "#e6edf3" }}>
          {code.split("\n").map((line, i) => {
            let jsx: React.ReactNode = line;
            // Simple syntax highlight via spans
            const highlighted = line
              .replace(/\/\/.*/g, (m) => `___COMMENT___${m}___END___`)
              .replace(/(`[^`]*`)/g, `___TMPL___$1___END___`)
              .replace(/"([^"]*)"/g, `___STR___"$1"___END___`)
              .replace(/'([^']*)'/g, `___STR2___'$1'___END___`);
            return (
              <span key={i} style={{ display: "block" }}>
                <span style={{ color: "rgba(255,255,255,0.2)", userSelect: "none", marginRight: "1.5rem", fontSize: "0.7rem" }}>{String(i + 1).padStart(2)}</span>
                {line.replace(/\/\/.*/g, (m) => `\x00COMMENT\x00${m}\x00ENDC\x00`)
                     .split(/\x00COMMENT\x00(.+?)\x00ENDC\x00/).map((part, pi) => {
                  if (pi % 2 === 1) return <span key={pi} style={{ color: "#8b949e" }}>{part}</span>;
                  return (
                    <span key={pi}>
                      {part.split(/(["'`][^"'`]*["'`])/g).map((seg, si) => {
                        if (/^["'`]/.test(seg)) return <span key={si} style={{ color: "#a5d6ff" }}>{seg}</span>;
                        return (
                          <span key={si}>
                            {seg.split(/\b(const|let|var|function|return|if|else|async|await|try|catch|new|class|extends|import|export|from|default|require|module|throw|for|of|in|true|false|null|undefined|WHERE|SELECT|FROM|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|NOT|NULL|FOREIGN|REFERENCES|INDEX|AUTO_INCREMENT|UNIQUE|DEFAULT|VARCHAR|INT|TEXT|DATETIME|DECIMAL|ENUM|JOIN|ON|AND|OR|ORDER|BY|GROUP|LIMIT|ALTER|ADD|CONSTRAINT)\b/g).map((w, wi) =>
                              keywords.includes(w) ? <span key={wi} style={{ color: "#ff7b72" }}>{w}</span> : <span key={wi}>{w}</span>
                            )}
                          </span>
                        );
                      })}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}

/* ─────────────────────── TAB 1: Architecture ─────────────────────── */
function ArchitectureTab() {
  const stack = [
    { layer: "Frontend", tech: "React + TypeScript + Tailwind CSS", icon: "⚛️", color: "#61dafb", desc: "SPA với React Router, Recharts, shadcn/ui" },
    { layer: "API Layer", tech: "REST API (JSON/HTTPS)", icon: "🔗", color: "#f0db4f", desc: "24 endpoints, JWT Authentication, CORS" },
    { layer: "Backend", tech: "Node.js + Express.js", icon: "🟢", color: "#68a063", desc: "MVC pattern, Middleware, Error handling" },
    { layer: "Database", tech: "MySQL 8.0", icon: "🐬", color: "#00758f", desc: "5 bảng chính, quan hệ khóa ngoại, index tối ưu" },
  ];

  const mvc = [
    { name: "Routes", icon: ArrowRight, color: "#f0db4f", desc: "Định nghĩa các endpoint URL, method HTTP, ánh xạ tới controller", example: "/api/exams → examController.getAll" },
    { name: "Middleware", icon: ShieldCheck, color: "#818cf8", desc: "Xác thực JWT, kiểm tra phân quyền, validate input, log request", example: "authenticateToken, isAdmin, validateExam" },
    { name: "Controllers", icon: Cpu, color: "#34d399", desc: "Xử lý logic nghiệp vụ, gọi Model, trả về response JSON", example: "examController.create(), userController.login()" },
    { name: "Models", icon: Database, color: "#60a5fa", desc: "Tương tác CSDL qua SQL thuần, định nghĩa schema, validation", example: "User.findById(), Exam.create(), Result.save()" },
  ];

  const fileTree = `backend/
├── src/
│   ├── config/
│   │   ├── database.js       # Kết nối MySQL
│   │   └── jwt.js            # Cấu hình JWT
│   ├── models/
│   │   ├── User.js           # Model người dùng
│   │   ├── Exam.js           # Model kỳ thi
│   │   ├── Question.js       # Model câu hỏi
│   │   ├── ExamResult.js     # Model kết quả
│   │   └── ExamSession.js    # Model phiên thi
│   ├── controllers/
│   │   ├── authController.js       # Đăng nhập/đăng ký
│   │   ├── userController.js       # CRUD người dùng
│   │   ├── examController.js       # CRUD kỳ thi
│   │   ├── questionController.js   # CRUD câu hỏi
│   │   ├── resultController.js     # Kết quả thi
│   │   └── statsController.js      # Thống kê
│   ├── routes/
│   │   ├── auth.routes.js    # /api/auth/*
│   │   ├── user.routes.js    # /api/users/*
│   │   ├── exam.routes.js    # /api/exams/*
│   │   ├── result.routes.js  # /api/results/*
│   │   └── stats.routes.js   # /api/stats/*
│   ├── middleware/
│   │   ├── auth.js           # JWT verify
│   │   ├── isAdmin.js        # Kiểm tra role admin
│   │   └── validate.js       # Input validation
│   └── app.js                # Express app setup
├── package.json
├── .env                      # PORT, DB, JWT_SECRET
└── server.js                 # Entry point`;

  return (
    <div className="space-y-6">
      {/* Stack */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Layers className="w-5 h-5" style={{ color: "#DA251D" }} />
            Kiến trúc tầng (Layered Architecture)
          </h3>
        </div>
        <div className="p-5 space-y-3">
          {stack.map((s, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <span className="text-2xl">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs px-2 py-0.5 rounded" style={{ background: `${s.color}20`, color: s.color, fontWeight: 700 }}>{s.layer}</span>
                  <span className="text-sm text-white" style={{ fontWeight: 600 }}>{s.tech}</span>
                </div>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{s.desc}</p>
              </div>
              {i < stack.length - 1 && <ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.2)", transform: "rotate(90deg)" }} />}
            </div>
          ))}
        </div>
      </div>

      {/* MVC */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Server className="w-5 h-5" style={{ color: "#DA251D" }} />
            Mô hình MVC + Middleware Flow
          </h3>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          {mvc.map((m, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${m.color}25` }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${m.color}20` }}>
                  <m.icon className="w-3.5 h-3.5" style={{ color: m.color }} />
                </div>
                <span className="text-sm text-white" style={{ fontWeight: 700 }}>{m.name}</span>
              </div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{m.desc}</p>
              <code className="text-xs px-2 py-1 rounded" style={{ background: "rgba(0,0,0,0.4)", color: m.color, fontFamily: "monospace" }}>{m.example}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Request Flow */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Zap className="w-5 h-5" style={{ color: "#DA251D" }} />
            Request Flow (Luồng xử lý request)
          </h3>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            {["Client (React)", "HTTP Request", "Express Router", "Auth Middleware", "Controller", "Model", "MySQL DB", "Response JSON"].map((step, i, arr) => (
              <div key={i} className="flex items-center gap-2">
                <div className="px-3 py-2 rounded-lg text-xs" style={{
                  background: i === 0 ? "rgba(218,37,29,0.2)" : i === arr.length - 1 ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.06)",
                  color: i === 0 ? "#DA251D" : i === arr.length - 1 ? "#34d399" : "rgba(255,255,255,0.7)",
                  border: `1px solid ${i === 0 ? "rgba(218,37,29,0.3)" : i === arr.length - 1 ? "rgba(52,211,153,0.3)" : "rgba(255,255,255,0.08)"}`,
                  fontWeight: 600
                }}>
                  {step}
                </div>
                {i < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* File tree */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <FileText className="w-5 h-5" style={{ color: "#DA251D" }} />
            Cấu trúc thư mục Backend
          </h3>
        </div>
        <div className="p-5">
          <CodeBlock code={fileTree} language="bash" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── TAB 2: Database ─────────────────────── */
const dbTables = [
  {
    name: "users",
    icon: "👤",
    color: "#60a5fa",
    desc: "Lưu thông tin sinh viên và admin",
    columns: [
      { name: "id", type: "INT", constraint: "PRIMARY KEY AUTO_INCREMENT", pk: true },
      { name: "full_name", type: "VARCHAR(150)", constraint: "NOT NULL", pk: false },
      { name: "student_id", type: "VARCHAR(20)", constraint: "UNIQUE", pk: false },
      { name: "email", type: "VARCHAR(100)", constraint: "UNIQUE NOT NULL", pk: false },
      { name: "password_hash", type: "VARCHAR(255)", constraint: "NOT NULL", pk: false },
      { name: "faculty", type: "VARCHAR(100)", constraint: "NULL", pk: false },
      { name: "class", type: "VARCHAR(50)", constraint: "NULL", pk: false },
      { name: "role", type: "ENUM('student','admin')", constraint: "DEFAULT 'student'", pk: false },
      { name: "status", type: "ENUM('active','inactive')", constraint: "DEFAULT 'active'", pk: false },
      { name: "created_at", type: "DATETIME", constraint: "DEFAULT NOW()", pk: false },
      { name: "updated_at", type: "DATETIME", constraint: "ON UPDATE NOW()", pk: false },
    ],
  },
  {
    name: "exams",
    icon: "📝",
    color: "#f472b6",
    desc: "Thông tin kỳ thi / đề thi",
    columns: [
      { name: "id", type: "INT", constraint: "PRIMARY KEY AUTO_INCREMENT", pk: true },
      { name: "name", type: "VARCHAR(200)", constraint: "NOT NULL", pk: false },
      { name: "subject", type: "VARCHAR(100)", constraint: "NOT NULL", pk: false },
      { name: "description", type: "TEXT", constraint: "NULL", pk: false },
      { name: "exam_type", type: "ENUM('practice','midterm','final')", constraint: "NOT NULL", pk: false },
      { name: "access_type", type: "ENUM('free','scheduled')", constraint: "DEFAULT 'scheduled'", pk: false },
      { name: "duration", type: "INT", constraint: "NOT NULL COMMENT 'phút'", pk: false },
      { name: "question_count", type: "INT", constraint: "DEFAULT 0", pk: false },
      { name: "start_date", type: "DATETIME", constraint: "NOT NULL", pk: false },
      { name: "end_date", type: "DATETIME", constraint: "NOT NULL", pk: false },
      { name: "status", type: "ENUM('active','upcoming','ended')", constraint: "DEFAULT 'upcoming'", pk: false },
      { name: "created_by", type: "INT", constraint: "FOREIGN KEY → users(id)", pk: false },
      { name: "created_at", type: "DATETIME", constraint: "DEFAULT NOW()", pk: false },
    ],
  },
  {
    name: "questions",
    icon: "❓",
    color: "#a78bfa",
    desc: "Câu hỏi trắc nghiệm của từng kỳ thi",
    columns: [
      { name: "id", type: "INT", constraint: "PRIMARY KEY AUTO_INCREMENT", pk: true },
      { name: "exam_id", type: "INT", constraint: "FOREIGN KEY → exams(id) ON DELETE CASCADE", pk: false },
      { name: "question_text", type: "TEXT", constraint: "NOT NULL", pk: false },
      { name: "option_a", type: "TEXT", constraint: "NOT NULL", pk: false },
      { name: "option_b", type: "TEXT", constraint: "NOT NULL", pk: false },
      { name: "option_c", type: "TEXT", constraint: "NOT NULL", pk: false },
      { name: "option_d", type: "TEXT", constraint: "NOT NULL", pk: false },
      { name: "correct_answer", type: "ENUM('A','B','C','D')", constraint: "NOT NULL", pk: false },
      { name: "explanation", type: "TEXT", constraint: "NULL", pk: false },
      { name: "order_number", type: "INT", constraint: "DEFAULT 1", pk: false },
    ],
  },
  {
    name: "exam_results",
    icon: "📊",
    color: "#34d399",
    desc: "Kết quả thi của sinh viên",
    columns: [
      { name: "id", type: "INT", constraint: "PRIMARY KEY AUTO_INCREMENT", pk: true },
      { name: "user_id", type: "INT", constraint: "FOREIGN KEY → users(id)", pk: false },
      { name: "exam_id", type: "INT", constraint: "FOREIGN KEY → exams(id)", pk: false },
      { name: "score", type: "DECIMAL(4,2)", constraint: "NOT NULL COMMENT '0.00 - 10.00'", pk: false },
      { name: "correct_answers", type: "INT", constraint: "NOT NULL", pk: false },
      { name: "total_questions", type: "INT", constraint: "NOT NULL", pk: false },
      { name: "completion_time", type: "INT", constraint: "NOT NULL COMMENT 'giây'", pk: false },
      { name: "answers_json", type: "JSON", constraint: "NULL COMMENT 'Đáp án đã chọn'", pk: false },
      { name: "submitted_at", type: "DATETIME", constraint: "DEFAULT NOW()", pk: false },
      { name: "status", type: "ENUM('completed','timeout')", constraint: "DEFAULT 'completed'", pk: false },
    ],
  },
  {
    name: "exam_sessions",
    icon: "⏱️",
    color: "#fb923c",
    desc: "Phiên làm bài (quản lý thời gian thi)",
    columns: [
      { name: "id", type: "INT", constraint: "PRIMARY KEY AUTO_INCREMENT", pk: true },
      { name: "user_id", type: "INT", constraint: "FOREIGN KEY → users(id)", pk: false },
      { name: "exam_id", type: "INT", constraint: "FOREIGN KEY → exams(id)", pk: false },
      { name: "start_time", type: "DATETIME", constraint: "DEFAULT NOW()", pk: false },
      { name: "end_time", type: "DATETIME", constraint: "NULL", pk: false },
      { name: "is_submitted", type: "TINYINT(1)", constraint: "DEFAULT 0", pk: false },
      { name: "token", type: "VARCHAR(255)", constraint: "UNIQUE COMMENT 'Session token'", pk: false },
    ],
  },
];

const sqlCreate = `-- =============================================
-- PTIT EXAM SYSTEM - Database Schema
-- MySQL 8.0
-- =============================================

CREATE DATABASE ptit_exam CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ptit_exam;

-- Bảng người dùng
CREATE TABLE users (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  full_name     VARCHAR(150) NOT NULL,
  student_id    VARCHAR(20) UNIQUE,
  email         VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  faculty       VARCHAR(100),
  class         VARCHAR(50),
  role          ENUM('student', 'admin') DEFAULT 'student',
  status        ENUM('active', 'inactive') DEFAULT 'active',
  created_at    DATETIME DEFAULT NOW(),
  updated_at    DATETIME DEFAULT NOW() ON UPDATE NOW(),
  INDEX idx_email (email),
  INDEX idx_student_id (student_id)
);

-- Bảng kỳ thi
CREATE TABLE exams (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  name           VARCHAR(200) NOT NULL,
  subject        VARCHAR(100) NOT NULL,
  description    TEXT,
  exam_type      ENUM('practice','midterm','final') NOT NULL,
  access_type    ENUM('free','scheduled') DEFAULT 'scheduled',
  duration       INT NOT NULL COMMENT 'Thời gian làm bài (phút)',
  question_count INT DEFAULT 0,
  start_date     DATETIME NOT NULL,
  end_date       DATETIME NOT NULL,
  status         ENUM('active','upcoming','ended') DEFAULT 'upcoming',
  created_by     INT,
  created_at     DATETIME DEFAULT NOW(),
  updated_at     DATETIME DEFAULT NOW() ON UPDATE NOW(),
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_subject (subject)
);

-- Bảng câu hỏi
CREATE TABLE questions (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  exam_id       INT NOT NULL,
  question_text TEXT NOT NULL,
  option_a      TEXT NOT NULL,
  option_b      TEXT NOT NULL,
  option_c      TEXT NOT NULL,
  option_d      TEXT NOT NULL,
  correct_answer ENUM('A','B','C','D') NOT NULL,
  explanation   TEXT,
  order_number  INT DEFAULT 1,
  FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
  INDEX idx_exam_id (exam_id)
);

-- Bảng kết quả thi
CREATE TABLE exam_results (
  id              INT PRIMARY KEY AUTO_INCREMENT,
  user_id         INT NOT NULL,
  exam_id         INT NOT NULL,
  score           DECIMAL(4,2) NOT NULL,
  correct_answers INT NOT NULL,
  total_questions INT NOT NULL,
  completion_time INT NOT NULL COMMENT 'Thời gian hoàn thành (giây)',
  answers_json    JSON COMMENT 'Đáp án sinh viên đã chọn',
  submitted_at    DATETIME DEFAULT NOW(),
  status          ENUM('completed','timeout') DEFAULT 'completed',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
  UNIQUE KEY uq_user_exam (user_id, exam_id),
  INDEX idx_exam_id (exam_id)
);

-- Bảng phiên thi
CREATE TABLE exam_sessions (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  user_id      INT NOT NULL,
  exam_id      INT NOT NULL,
  start_time   DATETIME DEFAULT NOW(),
  end_time     DATETIME,
  is_submitted TINYINT(1) DEFAULT 0,
  token        VARCHAR(255) UNIQUE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
);`;

function DatabaseTab() {
  const [activeTable, setActiveTable] = useState<string | null>("users");
  const [showSQL, setShowSQL] = useState(false);

  const active = dbTables.find((t) => t.name === activeTable);

  return (
    <div className="space-y-6">
      {/* ERD Overview */}
      <div className="rounded-2xl p-5" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <h3 className="text-white flex items-center gap-2 mb-4" style={{ fontWeight: 700 }}>
          <Table className="w-5 h-5" style={{ color: "#DA251D" }} />
          ERD – Quan hệ giữa các bảng
        </h3>
        <div className="flex flex-wrap gap-3 items-start justify-center">
          {/* users box */}
          <div className="rounded-xl p-4 min-w-[130px]" style={{ background: "rgba(96,165,250,0.1)", border: "2px solid rgba(96,165,250,0.4)" }}>
            <p className="text-center text-sm mb-1" style={{ color: "#60a5fa", fontWeight: 700 }}>👤 users</p>
            <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.4)" }}>PK: id</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="text-xs text-center px-2" style={{ color: "rgba(255,255,255,0.3)" }}>1 → N</div>
            <ArrowRight className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-xl p-4 min-w-[150px]" style={{ background: "rgba(244,114,182,0.1)", border: "2px solid rgba(244,114,182,0.4)" }}>
              <p className="text-center text-sm mb-1" style={{ color: "#f472b6", fontWeight: 700 }}>📝 exams</p>
              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.4)" }}>FK: created_by</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="text-xs text-center px-2" style={{ color: "rgba(255,255,255,0.3)" }}>1 → N</div>
            <ArrowRight className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-xl p-4 min-w-[150px]" style={{ background: "rgba(167,139,250,0.1)", border: "2px solid rgba(167,139,250,0.4)" }}>
              <p className="text-center text-sm mb-1" style={{ color: "#a78bfa", fontWeight: 700 }}>❓ questions</p>
              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.4)" }}>FK: exam_id</p>
            </div>
            <div className="rounded-xl p-4 min-w-[150px]" style={{ background: "rgba(52,211,153,0.1)", border: "2px solid rgba(52,211,153,0.4)" }}>
              <p className="text-center text-sm mb-1" style={{ color: "#34d399", fontWeight: 700 }}>📊 exam_results</p>
              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.4)" }}>FK: user_id, exam_id</p>
            </div>
            <div className="rounded-xl p-4 min-w-[150px]" style={{ background: "rgba(251,146,60,0.1)", border: "2px solid rgba(251,146,60,0.4)" }}>
              <p className="text-center text-sm mb-1" style={{ color: "#fb923c", fontWeight: 700 }}>⏱️ exam_sessions</p>
              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.4)" }}>FK: user_id, exam_id</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Detail */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Database className="w-5 h-5" style={{ color: "#DA251D" }} />
            Chi tiết các bảng
          </h3>
        </div>
        {/* Table selector */}
        <div className="flex flex-wrap gap-2 p-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          {dbTables.map((t) => (
            <button
              key={t.name}
              onClick={() => setActiveTable(t.name)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all"
              style={{
                background: activeTable === t.name ? `${t.color}20` : "rgba(255,255,255,0.04)",
                color: activeTable === t.name ? t.color : "rgba(255,255,255,0.5)",
                border: `1px solid ${activeTable === t.name ? `${t.color}40` : "rgba(255,255,255,0.08)"}`,
                fontWeight: activeTable === t.name ? 700 : 400,
              }}
            >
              <span>{t.icon}</span>
              <code className="text-xs">{t.name}</code>
            </button>
          ))}
        </div>
        {active && (
          <div className="p-5">
            <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>{active.desc}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    {["Column", "Type", "Constraint / Ghi chú"].map((h) => (
                      <th key={h} className="text-left py-2 px-3 text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: "0.05em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {active.columns.map((col, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                      className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          {col.pk && <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(251,191,36,0.2)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.3)" }}>PK</span>}
                          {col.constraint.includes("FOREIGN KEY") && <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(96,165,250,0.2)", color: "#60a5fa", border: "1px solid rgba(96,165,250,0.3)" }}>FK</span>}
                          <code className="text-sm" style={{ color: active.color, fontFamily: "monospace" }}>{col.name}</code>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <code className="text-xs" style={{ color: "#a78bfa", fontFamily: "monospace" }}>{col.type}</code>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{col.constraint}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* SQL Script */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <button
          className="w-full flex items-center justify-between px-5 py-4"
          onClick={() => setShowSQL(!showSQL)}
        >
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Terminal className="w-5 h-5" style={{ color: "#DA251D" }} />
            SQL Script – Tạo toàn bộ database
          </h3>
          <ChevronDown className="w-4 h-4 transition-transform" style={{ color: "rgba(255,255,255,0.4)", transform: showSQL ? "rotate(180deg)" : "rotate(0deg)" }} />
        </button>
        {showSQL && (
          <div className="p-5 pt-0">
            <CodeBlock code={sqlCreate} language="SQL" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────── TAB 3: APIs ─────────────────────── */
const apiGroups = [
  {
    title: "🔐 Authentication",
    tag: "auth",
    color: "#fb923c",
    apis: [
      {
        id: 1, method: "POST", path: "/api/auth/login",
        desc: "Đăng nhập sinh viên",
        auth: false, admin: false,
        input: `{ "email": "anvn@ptit.edu.vn", "password": "123456" }`,
        output: `{ "success": true, "token": "eyJhbGciOiJIUzI1NiIs...", "user": { "id": 1, "full_name": "Nguyễn Văn An", "email": "anvn@ptit.edu.vn", "role": "student", "student_id": "B21DCCN001" } }`,
      },
      {
        id: 2, method: "POST", path: "/api/auth/admin/login",
        desc: "Đăng nhập admin",
        auth: false, admin: false,
        input: `{ "email": "admin@ptit.edu.vn", "password": "admin123" }`,
        output: `{ "success": true, "token": "eyJhbGciOiJIUzI1NiIs...", "user": { "id": 1, "full_name": "Admin PTIT", "role": "admin" } }`,
      },
      {
        id: 3, method: "POST", path: "/api/auth/register",
        desc: "Đăng ký tài khoản sinh viên",
        auth: false, admin: false,
        input: `{ "full_name": "Nguyễn Văn B", "student_id": "B21DCCN010", "email": "bvn@ptit.edu.vn", "password": "123456", "faculty": "Công nghệ thông tin", "class": "D21CQCN01-B" }`,
        output: `{ "success": true, "message": "Đăng ký thành công", "user": { "id": 9, "email": "bvn@ptit.edu.vn" } }`,
      },
      {
        id: 4, method: "POST", path: "/api/auth/logout",
        desc: "Đăng xuất (invalidate token)",
        auth: true, admin: false,
        input: `Headers: { "Authorization": "Bearer <token>" }`,
        output: `{ "success": true, "message": "Đăng xuất thành công" }`,
      },
      {
        id: 5, method: "GET", path: "/api/auth/me",
        desc: "Lấy thông tin người dùng hiện tại",
        auth: true, admin: false,
        input: `Headers: { "Authorization": "Bearer <token>" }`,
        output: `{ "success": true, "user": { "id": 1, "full_name": "Nguyễn Văn An", "email": "anvn@ptit.edu.vn", "role": "student", "student_id": "B21DCCN001", "faculty": "Công nghệ thông tin" } }`,
      },
    ],
  },
  {
    title: "👥 Users (Người dùng)",
    tag: "user",
    color: "#60a5fa",
    apis: [
      {
        id: 6, method: "GET", path: "/api/users",
        desc: "Lấy danh sách tất cả người dùng (có phân trang, lọc)",
        auth: true, admin: true,
        input: `Query: ?page=1&limit=10&status=active&search=Nguyen`,
        output: `{ "success": true, "data": [ { "id": 1, "full_name": "Nguyễn Văn An", "student_id": "B21DCCN001", "email": "...", "faculty": "...", "status": "active", "exams_completed": 5, "avg_score": 7.8 } ], "pagination": { "total": 8, "page": 1, "limit": 10 } }`,
      },
      {
        id: 7, method: "GET", path: "/api/users/:id",
        desc: "Lấy chi tiết một người dùng",
        auth: true, admin: true,
        input: `Params: id=1`,
        output: `{ "success": true, "data": { "id": 1, "full_name": "Nguyễn Văn An", "student_id": "B21DCCN001", "email": "anvn@ptit.edu.vn", "faculty": "Công nghệ thông tin", "class": "D21CQCN01-B", "status": "active", "results": [...] } }`,
      },
      {
        id: 8, method: "POST", path: "/api/users",
        desc: "Tạo tài khoản người dùng mới (admin)",
        auth: true, admin: true,
        input: `{ "full_name": "Trần Thị C", "student_id": "B21DCCN011", "email": "ctran@ptit.edu.vn", "password": "ptit@2025", "faculty": "CNTT", "class": "D21CQCN02-B", "role": "student" }`,
        output: `{ "success": true, "message": "Tạo người dùng thành công", "data": { "id": 10, "full_name": "Trần Thị C" } }`,
      },
      {
        id: 9, method: "PUT", path: "/api/users/:id",
        desc: "Cập nhật thông tin người dùng",
        auth: true, admin: true,
        input: `Params: id=1 | Body: { "full_name": "Nguyễn Văn An Updated", "status": "inactive" }`,
        output: `{ "success": true, "message": "Cập nhật thành công", "data": { "id": 1, "full_name": "Nguyễn Văn An Updated", "status": "inactive" } }`,
      },
      {
        id: 10, method: "DELETE", path: "/api/users/:id",
        desc: "Xóa người dùng",
        auth: true, admin: true,
        input: `Params: id=1`,
        output: `{ "success": true, "message": "Đã xóa người dùng" }`,
      },
      {
        id: 11, method: "GET", path: "/api/users/:id/results",
        desc: "Lấy toàn bộ kết quả thi của một sinh viên",
        auth: true, admin: false,
        input: `Params: id=1`,
        output: `{ "success": true, "data": [ { "exam_id": 1, "exam_name": "Giữa kỳ - Lập trình Web", "score": 7.5, "correct_answers": 30, "total_questions": 40, "submitted_at": "2025-03-10T09:55:00" } ] }`,
      },
    ],
  },
  {
    title: "📝 Exams (Kỳ thi)",
    tag: "exam",
    color: "#f472b6",
    apis: [
      {
        id: 12, method: "GET", path: "/api/exams",
        desc: "Lấy danh sách kỳ thi (có lọc theo status, type)",
        auth: true, admin: false,
        input: `Query: ?status=active&type=midterm&page=1&limit=10`,
        output: `{ "success": true, "data": [ { "id": 2, "name": "Thi cuối kỳ - CSDL", "subject": "Cơ sở dữ liệu", "exam_type": "final", "duration": 90, "start_date": "2025-03-15", "status": "active", "participants": 85 } ] }`,
      },
      {
        id: 13, method: "GET", path: "/api/exams/:id",
        desc: "Lấy chi tiết kỳ thi (không có đáp án)",
        auth: true, admin: false,
        input: `Params: id=2`,
        output: `{ "success": true, "data": { "id": 2, "name": "...", "subject": "...", "description": "...", "duration": 90, "question_count": 60, "status": "active", "can_take": true } }`,
      },
      {
        id: 14, method: "POST", path: "/api/exams",
        desc: "Tạo kỳ thi mới (admin)",
        auth: true, admin: true,
        input: `{ "name": "Giữa kỳ - ATTT", "subject": "An toàn thông tin", "exam_type": "midterm", "duration": 60, "start_date": "2025-05-01T08:00:00", "end_date": "2025-05-01T10:00:00" }`,
        output: `{ "success": true, "message": "Tạo kỳ thi thành công", "data": { "id": 7, "name": "Giữa kỳ - ATTT" } }`,
      },
      {
        id: 15, method: "PUT", path: "/api/exams/:id",
        desc: "Cập nhật thông tin kỳ thi (admin)",
        auth: true, admin: true,
        input: `Params: id=7 | Body: { "duration": 75, "status": "upcoming" }`,
        output: `{ "success": true, "message": "Cập nhật kỳ thi thành công", "data": { "id": 7, "duration": 75 } }`,
      },
      {
        id: 16, method: "DELETE", path: "/api/exams/:id",
        desc: "Xóa kỳ thi (kéo theo xóa questions, results)",
        auth: true, admin: true,
        input: `Params: id=7`,
        output: `{ "success": true, "message": "Đã xóa kỳ thi" }`,
      },
      {
        id: 17, method: "GET", path: "/api/exams/:id/questions",
        desc: "Lấy câu hỏi kỳ thi (có đáp án - chỉ admin; không có đáp án - sinh viên đang thi)",
        auth: true, admin: false,
        input: `Params: id=1 | Headers: Authorization Bearer`,
        output: `{ "success": true, "data": [ { "id": 1, "question_text": "HTML là viết tắt của?", "option_a": "HyperText Markup Language", "option_b": "...", "option_c": "...", "option_d": "..." } ] }`,
      },
      {
        id: 18, method: "POST", path: "/api/exams/:id/questions",
        desc: "Thêm/cập nhật câu hỏi cho kỳ thi (hỗ trợ import Excel)",
        auth: true, admin: true,
        input: `Params: id=1 | Body: { "questions": [ { "question_text": "...", "option_a": "...", "option_b": "...", "option_c": "...", "option_d": "...", "correct_answer": "A", "explanation": "..." } ] }`,
        output: `{ "success": true, "message": "Đã lưu 40 câu hỏi", "question_count": 40 }`,
      },
    ],
  },
  {
    title: "📊 Results (Kết quả thi)",
    tag: "result",
    color: "#34d399",
    apis: [
      {
        id: 19, method: "POST", path: "/api/exams/:id/start",
        desc: "Bắt đầu phiên thi (tạo session, trả về câu hỏi không có đáp án)",
        auth: true, admin: false,
        input: `Params: id=2 | Headers: Authorization Bearer`,
        output: `{ "success": true, "session_token": "sess_abc123", "start_time": "2025-03-15T08:00:00", "questions": [ { "id": 1, "question_text": "...", "option_a": "...", ... } ], "duration": 90 }`,
      },
      {
        id: 20, method: "POST", path: "/api/exams/:id/submit",
        desc: "Nộp bài thi, tính điểm tự động",
        auth: true, admin: false,
        input: `Params: id=2 | Body: { "session_token": "sess_abc123", "answers": { "1": "A", "2": "C", "3": "B", "4": "D" } }`,
        output: `{ "success": true, "result": { "score": 8.5, "correct_answers": 51, "total_questions": 60, "completion_time": 4200, "status": "completed", "details": [ { "question_id": 1, "your_answer": "A", "correct_answer": "A", "is_correct": true } ] } }`,
      },
      {
        id: 21, method: "GET", path: "/api/exams/:id/results",
        desc: "Lấy kết quả của tất cả sinh viên trong kỳ thi (admin)",
        auth: true, admin: true,
        input: `Params: id=1 | Query: ?page=1&limit=20`,
        output: `{ "success": true, "exam_name": "Giữa kỳ - Lập trình Web", "summary": { "total": 120, "avg_score": 7.5, "completion_rate": 92 }, "data": [ { "student_name": "Nguyễn Văn An", "student_id": "B21DCCN001", "score": 7.5, "status": "completed" } ] }`,
      },
      {
        id: 22, method: "GET", path: "/api/results/:id",
        desc: "Lấy chi tiết một kết quả thi (kèm đáp án đúng/sai)",
        auth: true, admin: false,
        input: `Params: id=r1`,
        output: `{ "success": true, "data": { "score": 7.5, "correct_answers": 30, "total_questions": 40, "completion_time": 3300, "submitted_at": "...", "question_details": [ { "question_text": "HTML là viết tắt của?", "your_answer": "A", "correct_answer": "A", "is_correct": true, "explanation": "..." } ] } }`,
      },
    ],
  },
  {
    title: "📈 Statistics (Thống kê)",
    tag: "stat",
    color: "#38bdf8",
    apis: [
      {
        id: 23, method: "GET", path: "/api/stats/overview",
        desc: "Thống kê tổng quan toàn hệ thống (admin dashboard)",
        auth: true, admin: true,
        input: `Headers: Authorization Bearer (admin token)`,
        output: `{ "success": true, "data": { "total_students": 8, "total_exams": 6, "total_results": 20, "active_exams": 1, "avg_score_overall": 7.1, "completion_rate_overall": 85.5 } }`,
      },
      {
        id: 24, method: "GET", path: "/api/stats/monthly",
        desc: "Thống kê theo tháng (số lượt thi, điểm trung bình)",
        auth: true, admin: true,
        input: `Query: ?from=2024-10&to=2025-03`,
        output: `{ "success": true, "data": [ { "month": "T10/2024", "participants": 210, "avg_score": 7.1 }, { "month": "T11/2024", "participants": 185, "avg_score": 6.8 } ] }`,
      },
    ],
  },
];

function ApisTab() {
  const [openApis, setOpenApis] = useState<Set<number>>(new Set([1]));
  const toggle = (id: number) => setOpenApis((prev) => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });

  const totalApis = apiGroups.reduce((acc, g) => acc + g.apis.length, 0);
  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {apiGroups.map((g) => (
          <div key={g.tag} className="rounded-xl p-4 text-center" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${g.color}30` }}>
            <p className="text-2xl mb-1">{g.title.split(" ")[0]}</p>
            <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>{g.title.slice(3)}</p>
            <p className="text-lg" style={{ color: g.color, fontWeight: 700 }}>{g.apis.length}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: "rgba(218,37,29,0.1)", border: "1px solid rgba(218,37,29,0.2)" }}>
        <span className="text-2xl" style={{ color: "#DA251D", fontWeight: 700 }}>{totalApis}</span>
        <div>
          <p className="text-white text-sm" style={{ fontWeight: 700 }}>Tổng số API Endpoints</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>REST API – JSON – JWT Authentication</p>
        </div>
      </div>

      {/* API list */}
      {apiGroups.map((group) => (
        <div key={group.tag} className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: `${group.color}08` }}>
            <span className="text-lg">{group.title.split(" ")[0]}</span>
            <h3 className="text-white" style={{ fontWeight: 700 }}>{group.title.slice(2)}</h3>
            <span className="ml-auto text-xs px-2 py-0.5 rounded" style={{ background: `${group.color}20`, color: group.color }}>{group.apis.length} APIs</span>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {group.apis.map((api) => {
              const open = openApis.has(api.id);
              return (
                <div key={api.id}>
                  <button
                    className="w-full flex items-center gap-3 px-5 py-3.5 text-left hover:bg-white/[0.02] transition-colors"
                    onClick={() => toggle(api.id)}
                  >
                    <span className="text-xs px-1.5 py-0.5 rounded" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>#{api.id.toString().padStart(2, "0")}</span>
                    <Badge color={api.method}>{api.method}</Badge>
                    <code className="text-sm flex-1 text-left" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "monospace" }}>{api.path}</code>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {api.auth && <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.25)" }}>🔒 JWT</span>}
                      {api.admin && <Badge color="admin">Admin only</Badge>}
                    </div>
                    <ChevronDown className="w-4 h-4 flex-shrink-0 transition-transform ml-2" style={{ color: "rgba(255,255,255,0.3)", transform: open ? "rotate(180deg)" : "rotate(0deg)" }} />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 space-y-3" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{api.desc}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.08em" }}>📥 INPUT</p>
                          <div className="rounded-lg p-3 overflow-x-auto" style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.06)" }}>
                            <pre className="text-xs" style={{ color: "#a5d6ff", fontFamily: "monospace", whiteSpace: "pre-wrap" }}>{api.input}</pre>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.08em" }}>📤 OUTPUT</p>
                          <div className="rounded-lg p-3 overflow-x-auto" style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.06)" }}>
                            <pre className="text-xs" style={{ color: "#7ee787", fontFamily: "monospace", whiteSpace: "pre-wrap" }}>{api.output}</pre>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────── TAB 4: Code MVC ─────────────────────── */
const codeSnippets = [
  {
    title: "config/database.js – Kết nối MySQL",
    icon: "🗄️",
    color: "#60a5fa",
    language: "javascript",
    code: `const mysql = require('mysql2/promise');
require('dotenv').config();

// Tạo connection pool (tối ưu hiệu năng)
const pool = mysql.createPool({
  host:     process.env.DB_HOST || 'localhost',
  user:     process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'ptit_exam',
  port:     process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Kiểm tra kết nối khi khởi động
async function testConnection() {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Kết nối MySQL thành công!');
    conn.release();
  } catch (err) {
    console.error('❌ Lỗi kết nối MySQL:', err.message);
    process.exit(1);
  }
}

module.exports = { pool, testConnection };`,
  },
  {
    title: "models/Exam.js – Model kỳ thi",
    icon: "📝",
    color: "#f472b6",
    language: "javascript",
    code: `const { pool } = require('../config/database');

class ExamModel {
  // Lấy tất cả kỳ thi (có lọc, phân trang)
  static async findAll({ status, type, page = 1, limit = 10 }) {
    let sql = 'SELECT * FROM exams WHERE 1=1';
    const params = [];
    
    if (status) { sql += ' AND status = ?'; params.push(status); }
    if (type)   { sql += ' AND exam_type = ?'; params.push(type); }
    
    const offset = (page - 1) * limit;
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    const [rows] = await pool.execute(sql, params);
    return rows;
  }

  // Lấy một kỳ thi theo ID
  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM exams WHERE id = ?', [id]
    );
    return rows[0] || null;
  }

  // Tạo kỳ thi mới
  static async create(data) {
    const { name, subject, description, exam_type, access_type,
            duration, start_date, end_date, created_by } = data;
    const [result] = await pool.execute(
      \`INSERT INTO exams 
       (name, subject, description, exam_type, access_type, 
        duration, start_date, end_date, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
      [name, subject, description, exam_type, access_type,
       duration, start_date, end_date, created_by]
    );
    return { id: result.insertId, ...data };
  }

  // Cập nhật kỳ thi
  static async update(id, data) {
    const fields = Object.keys(data).map(k => \`\${k} = ?\`).join(', ');
    const values = [...Object.values(data), id];
    await pool.execute(\`UPDATE exams SET \${fields} WHERE id = ?\`, values);
    return this.findById(id);
  }

  // Xóa kỳ thi
  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM exams WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = ExamModel;`,
  },
  {
    title: "middleware/auth.js – JWT Authentication",
    icon: "🔒",
    color: "#818cf8",
    language: "javascript",
    code: `const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'ptit_secret_key';

// Middleware xác thực JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Không có token xác thực. Vui lòng đăng nhập.',
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: 'Token không hợp lệ hoặc đã hết hạn.',
    });
  }
}

// Middleware kiểm tra quyền admin
function isAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Bạn không có quyền truy cập chức năng này.',
    });
  }
  next();
}

module.exports = { authenticateToken, isAdmin };`,
  },
  {
    title: "controllers/authController.js – Controller xác thực",
    icon: "⚙️",
    color: "#34d399",
    language: "javascript",
    code: `const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'ptit_secret_key';

// POST /api/auth/login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email và mật khẩu là bắt buộc' });
    }

    // Tìm user trong DB
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ? AND status = "active"', [email]
    );
    
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Email hoặc mật khẩu không đúng' });
    }

    const user = rows[0];

    // Kiểm tra mật khẩu
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Email hoặc mật khẩu không đúng' });
    }

    // Tạo JWT token (hết hạn sau 24h)
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: { id: user.id, full_name: user.full_name, email: user.email,
              role: user.role, student_id: user.student_id },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
  }
}

module.exports = { login };`,
  },
  {
    title: "controllers/examController.js – Controller kỳ thi",
    icon: "📋",
    color: "#fb923c",
    language: "javascript",
    code: `const ExamModel = require('../models/Exam');

// GET /api/exams
async function getAll(req, res) {
  try {
    const { status, type, page, limit } = req.query;
    const exams = await ExamModel.findAll({ status, type, page, limit });
    res.json({ success: true, data: exams });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET /api/exams/:id
async function getById(req, res) {
  try {
    const exam = await ExamModel.findById(req.params.id);
    if (!exam) return res.status(404).json({ success: false, message: 'Không tìm thấy kỳ thi' });
    res.json({ success: true, data: exam });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST /api/exams (admin only)
async function create(req, res) {
  try {
    const examData = { ...req.body, created_by: req.user.id };
    const exam = await ExamModel.create(examData);
    res.status(201).json({ success: true, message: 'Tạo kỳ thi thành công', data: exam });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// PUT /api/exams/:id (admin only)
async function update(req, res) {
  try {
    const exam = await ExamModel.update(req.params.id, req.body);
    if (!exam) return res.status(404).json({ success: false, message: 'Không tìm thấy kỳ thi' });
    res.json({ success: true, message: 'Cập nhật thành công', data: exam });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { getAll, getById, create, update };`,
  },
  {
    title: "routes/exam.routes.js – Route định nghĩa",
    icon: "🔀",
    color: "#f0db4f",
    language: "javascript",
    code: `const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Public routes (cần JWT nhưng không cần admin)
router.get('/',    authenticateToken, examController.getAll);
router.get('/:id', authenticateToken, examController.getById);
router.get('/:id/questions', authenticateToken, examController.getQuestions);

// Admin-only routes
router.post('/',   authenticateToken, isAdmin, examController.create);
router.put('/:id', authenticateToken, isAdmin, examController.update);
router.delete('/:id', authenticateToken, isAdmin, examController.remove);

// Exam taking (sinh viên)
router.post('/:id/start',  authenticateToken, examController.startExam);
router.post('/:id/submit', authenticateToken, examController.submitExam);
router.get('/:id/results', authenticateToken, isAdmin, examController.getResults);

module.exports = router;`,
  },
  {
    title: "app.js – Express App Setup",
    icon: "🚀",
    color: "#68a063",
    language: "javascript",
    code: `const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');
const authRoutes    = require('./routes/auth.routes');
const userRoutes    = require('./routes/user.routes');
const examRoutes    = require('./routes/exam.routes');
const resultRoutes  = require('./routes/result.routes');
const statsRoutes   = require('./routes/stats.routes');

const app = express();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth',    authRoutes);
app.use('/api/users',   userRoutes);
app.use('/api/exams',   examRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/stats',   statsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'PTIT Exam API đang chạy', timestamp: new Date() });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Lỗi server nội bộ' });
});

// Start server
const PORT = process.env.PORT || 3001;
testConnection().then(() => {
  app.listen(PORT, () => {
    console.log(\`🚀 PTIT Exam API chạy tại http://localhost:\${PORT}\`);
  });
});

module.exports = app;`,
  },
  {
    title: ".env – Cấu hình môi trường",
    icon: "⚙️",
    color: "#94a3b8",
    language: "bash",
    code: `# Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=ptit_exam

# JWT
JWT_SECRET=ptit_exam_super_secret_key_2025
JWT_EXPIRES_IN=24h

# Bcrypt
BCRYPT_ROUNDS=10`,
  },
  {
    title: "package.json – Dependencies",
    icon: "📦",
    color: "#e2e8f0",
    language: "json",
    code: `{
  "name": "ptit-exam-backend",
  "version": "1.0.0",
  "description": "PTIT Online Exam System - Backend API",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mysql2": "^3.6.5",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "multer": "^1.4.5",
    "xlsx": "^0.18.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}`,
  },
];

function CodeTab() {
  const [active, setActive] = useState(0);
  const snippet = codeSnippets[active];

  const steps = [
    { step: "1", title: "Cài đặt Node.js & MySQL", desc: "Node.js ≥ 18, MySQL 8.0", cmd: "node --version && mysql --version" },
    { step: "2", title: "Tạo project", desc: "mkdir backend && cd backend && npm init -y", cmd: "npm init -y" },
    { step: "3", title: "Cài dependencies", desc: "Cài tất cả package cần thiết", cmd: "npm install express mysql2 bcryptjs jsonwebtoken cors dotenv" },
    { step: "4", title: "Tạo database", desc: "Chạy SQL script tạo bảng", cmd: "mysql -u root -p < schema.sql" },
    { step: "5", title: "Cấu hình .env", desc: "Copy .env.example → .env, điền thông tin DB", cmd: "cp .env.example .env" },
    { step: "6", title: "Chạy server", desc: "npm run dev (development mode)", cmd: "npm run dev" },
  ];

  return (
    <div className="space-y-6">
      {/* Quick start */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Terminal className="w-5 h-5" style={{ color: "#DA251D" }} />
            Hướng dẫn khởi chạy Backend
          </h3>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {steps.map((s, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm flex-shrink-0" style={{ background: "#DA251D", fontWeight: 700, color: "white" }}>{s.step}</div>
                <span className="text-sm text-white" style={{ fontWeight: 600 }}>{s.title}</span>
              </div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.45)" }}>{s.desc}</p>
              <code className="text-xs block px-2 py-1.5 rounded" style={{ background: "rgba(0,0,0,0.4)", color: "#7ee787", fontFamily: "monospace" }}>{s.cmd}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Code snippets */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Code2 className="w-5 h-5" style={{ color: "#DA251D" }} />
            Code mẫu – Mô hình MVC
          </h3>
        </div>
        <div className="flex flex-col md:flex-row">
          {/* Sidebar tabs */}
          <div className="md:w-56 flex-shrink-0 p-3 space-y-1" style={{ borderRight: "1px solid rgba(255,255,255,0.05)" }}>
            {codeSnippets.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-xs transition-all"
                style={{
                  background: active === i ? `${s.color}18` : "transparent",
                  color: active === i ? s.color : "rgba(255,255,255,0.45)",
                  border: `1px solid ${active === i ? `${s.color}35` : "transparent"}`,
                  fontWeight: active === i ? 700 : 400,
                }}
              >
                <span className="flex-shrink-0">{s.icon}</span>
                <span className="truncate">{s.title.split(" – ")[0]}</span>
              </button>
            ))}
          </div>
          {/* Code panel */}
          <div className="flex-1 p-5 min-w-0">
            <div className="flex items-center gap-2 mb-3">
              <span>{snippet.icon}</span>
              <span className="text-sm text-white" style={{ fontWeight: 600 }}>{snippet.title}</span>
            </div>
            <CodeBlock code={snippet.code} language={snippet.language} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── TAB 5: Comparison ─────────────────────── */
function ComparisonTab() {
  const rows = [
    { criteria: "Tốc độ phát triển", manual: "Chậm (3-5 ngày/feature)", vibe: "Nhanh (2-4 giờ/feature)", winner: "vibe" },
    { criteria: "Chất lượng code", manual: "Cao, kiểm soát chặt", vibe: "Tốt, cần review kỹ", winner: "manual" },
    { criteria: "Hiểu biết sâu", manual: "Hiểu từng dòng code", vibe: "Cần verify lại logic", winner: "manual" },
    { criteria: "Xử lý lỗi", manual: "Tự viết, toàn diện", vibe: "AI generate, có thể thiếu edge case", winner: "manual" },
    { criteria: "Documentation", manual: "Tốn thời gian tự viết", vibe: "AI generate nhanh, đầy đủ", winner: "vibe" },
    { criteria: "Bảo mật", manual: "Kiểm soát chủ động", vibe: "Cần audit kỹ JWT, SQL inject", winner: "manual" },
    { criteria: "Phù hợp dự án", manual: "Dự án lớn, production", vibe: "MVP, prototype, học tập", winner: "vibe" },
    { criteria: "Chi phí nhân lực", manual: "Cao (nhiều thời gian)", vibe: "Thấp (AI hỗ trợ nhiều)", winner: "vibe" },
    { criteria: "Khả năng tùy biến", manual: "Hoàn toàn tự do", vibe: "Phụ thuộc AI output", winner: "manual" },
    { criteria: "Test coverage", manual: "Tự viết test đầy đủ", vibe: "AI generate test nhưng cần verify", winner: "manual" },
  ];

  const manualCode = `// MANUAL CODING - Auth Controller
// Lập trình viên tự viết từng dòng

async function login(req, res) {
  try {
    // 1. Validate input thủ công
    if (!req.body.email || !req.body.password) {
      return res.status(400).json({
        success: false,
        message: 'Email và mật khẩu là bắt buộc',
      });
    }

    // 2. Query database
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [req.body.email]
    );
    if (!rows.length) {
      return res.status(401).json({ 
        success: false, 
        message: 'Sai email hoặc mật khẩu' 
      });
    }

    // 3. So sánh password bằng bcrypt
    const match = await bcrypt.compare(
      req.body.password, rows[0].password_hash
    );
    if (!match) return res.status(401).json({ ... });

    // 4. Tạo JWT token
    const token = jwt.sign(
      { id: rows[0].id, role: rows[0].role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ success: true, token });
  } catch (err) {
    res.status(500).json({ ... });
  }
}

// Thời gian: ~2-3 giờ/feature`;

  const vibeCode = `// VIBE CODING với AI (Claude/ChatGPT)
// Prompt gửi cho AI:
/*
  "Tạo auth controller Node.js Express 
   với JWT login, MySQL, bcrypt, error handling
   đầy đủ cho hệ thống thi PTIT"
*/

// AI sinh ra trong ~30 giây:
const authController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Validate
      if (!email || !password) 
        return res.status(400).json({ 
          success: false, 
          message: 'Thiếu thông tin' 
        });

      // Find user
      const user = await UserModel.findByEmail(email);
      if (!user || !await bcrypt.compare(password, user.password_hash))
        return res.status(401).json({ 
          success: false, 
          message: 'Sai thông tin đăng nhập' 
        });

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET, { expiresIn: '24h' }
      );
      
      res.json({ success: true, token, user: sanitize(user) });
    } catch (error) {
      next(error); // centralized error handler
    }
  }
};

// Thời gian: ~30 giây, cần review 15-30 phút`;

  const metrics = [
    { label: "Feature/ngày (Manual)", value: "1-2", color: "#60a5fa", max: 5 },
    { label: "Feature/ngày (Vibe Coding)", value: "4-6", color: "#34d399", max: 5 },
    { label: "Bug rate (Manual)", value: "Thấp", color: "#60a5fa", desc: "~5%" },
    { label: "Bug rate (Vibe Coding)", value: "Trung bình", color: "#fbbf24", desc: "~15%, cần test kỹ" },
  ];

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={{ background: "rgba(96,165,250,0.08)", border: "2px solid rgba(96,165,250,0.25)" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(96,165,250,0.15)" }}>
              <Code2 className="w-5 h-5" style={{ color: "#60a5fa" }} />
            </div>
            <div>
              <h3 className="text-white" style={{ fontWeight: 700 }}>Manual Coding</h3>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Lập trình thủ công</p>
            </div>
          </div>
          <ul className="space-y-2">
            {["Kiểm soát hoàn toàn code", "Hiểu sâu từng logic", "Chất lượng & bảo mật cao", "Phù hợp production"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#60a5fa" }} />
                {p}
              </li>
            ))}
            {["Tốn nhiều thời gian", "Chi phí nhân lực cao"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                <XCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.25)" }} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl p-5" style={{ background: "rgba(52,211,153,0.08)", border: "2px solid rgba(52,211,153,0.25)" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(52,211,153,0.15)" }}>
              <Zap className="w-5 h-5" style={{ color: "#34d399" }} />
            </div>
            <div>
              <h3 className="text-white" style={{ fontWeight: 700 }}>Vibe Coding (AI-assisted)</h3>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Claude / ChatGPT hỗ trợ</p>
            </div>
          </div>
          <ul className="space-y-2">
            {["Tốc độ phát triển cực nhanh", "Tạo boilerplate tức thì", "Documentation tự động", "Phù hợp MVP/prototype"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#34d399" }} />
                {p}
              </li>
            ))}
            {["Cần review kỹ lưỡng", "Có thể thiếu edge cases"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.25)" }} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Comparison table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <GitCompare className="w-5 h-5" style={{ color: "#DA251D" }} />
            Bảng so sánh chi tiết
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <th className="text-left py-3 px-5 text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Tiêu chí</th>
                <th className="text-left py-3 px-5 text-xs" style={{ color: "#60a5fa", fontWeight: 600 }}>✏️ Manual Coding</th>
                <th className="text-left py-3 px-5 text-xs" style={{ color: "#34d399", fontWeight: 600 }}>⚡ Vibe Coding</th>
                <th className="text-left py-3 px-5 text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Tốt hơn</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-5 text-sm" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{row.criteria}</td>
                  <td className="py-3 px-5 text-xs" style={{ color: row.winner === "manual" ? "#60a5fa" : "rgba(255,255,255,0.5)" }}>{row.manual}</td>
                  <td className="py-3 px-5 text-xs" style={{ color: row.winner === "vibe" ? "#34d399" : "rgba(255,255,255,0.5)" }}>{row.vibe}</td>
                  <td className="py-3 px-5">
                    {row.winner === "manual" ? (
                      <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(96,165,250,0.15)", color: "#60a5fa" }}>Manual</span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}>Vibe Coding</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Code comparison */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="text-white flex items-center gap-2" style={{ fontWeight: 700 }}>
            <Code2 className="w-5 h-5" style={{ color: "#DA251D" }} />
            So sánh Code thực tế – Auth Controller
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full" style={{ background: "#60a5fa" }}></div>
              <span className="text-sm" style={{ color: "#60a5fa", fontWeight: 700 }}>Manual Coding</span>
            </div>
            <CodeBlock code={manualCode} language="javascript" />
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full" style={{ background: "#34d399" }}></div>
              <span className="text-sm" style={{ color: "#34d399", fontWeight: 700 }}>Vibe Coding (AI-assisted)</span>
            </div>
            <CodeBlock code={vibeCode} language="javascript" />
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(218,37,29,0.08)", border: "1px solid rgba(218,37,29,0.2)" }}>
        <h3 className="text-white flex items-center gap-2 mb-3" style={{ fontWeight: 700 }}>
          <CheckCircle2 className="w-5 h-5" style={{ color: "#DA251D" }} />
          Kết luận & Khuyến nghị
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "Dự án học tập / MVP", rec: "Dùng Vibe Coding", desc: "Tốc độ nhanh, đủ chức năng demo, tiết kiệm thời gian", color: "#34d399" },
            { title: "Dự án production", rec: "Manual Coding + AI review", desc: "Manual cho core logic, AI hỗ trợ boilerplate và documentation", color: "#fbbf24" },
            { title: "Dự án PTIT này", rec: "Vibe Coding là phù hợp", desc: "Demo trong 1-2 ngày, MVP đầy đủ 24 APIs, có thể mở rộng sau", color: "#DA251D" },
          ].map((c, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(0,0,0,0.2)", border: `1px solid ${c.color}25` }}>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>{c.title}</p>
              <p className="text-sm mb-2" style={{ color: c.color, fontWeight: 700 }}>→ {c.rec}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── Main Component ─────────────────────── */
const tabs = [
  { id: "architecture", label: "Kiến trúc", icon: Layers },
  { id: "database", label: "Database", icon: Database },
  { id: "apis", label: "Danh sách API", icon: Server },
  { id: "code", label: "Code MVC", icon: Code2 },
  { id: "comparison", label: "So sánh", icon: GitCompare },
];

export function BackendDocs() {
  const [activeTab, setActiveTab] = useState("architecture");

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, rgba(218,37,29,0.15) 0%, rgba(26,26,46,0.8) 100%)", border: "1px solid rgba(218,37,29,0.25)" }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(218,37,29,0.2)", border: "1px solid rgba(218,37,29,0.3)" }}>
                <BookOpen className="w-5 h-5" style={{ color: "#DA251D" }} />
              </div>
              <div>
                <h1 className="text-white" style={{ fontWeight: 700 }}>Backend Documentation</h1>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>PTIT Exam System – Node.js + Express + MySQL</p>
              </div>
            </div>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
              Tài liệu thiết kế backend đầy đủ: kiến trúc MVC, database schema, 24 API endpoints và so sánh phương pháp phát triển.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Node.js 18+", "Express 4", "MySQL 8", "JWT Auth", "REST API"].map((tag) => (
              <span key={tag} className="text-xs px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.1)" }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all"
              style={{
                background: active ? "rgba(218,37,29,0.15)" : "rgba(255,255,255,0.04)",
                color: active ? "#DA251D" : "rgba(255,255,255,0.5)",
                border: `1px solid ${active ? "rgba(218,37,29,0.3)" : "rgba(255,255,255,0.07)"}`,
                fontWeight: active ? 700 : 400,
              }}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === "architecture" && <ArchitectureTab />}
      {activeTab === "database" && <DatabaseTab />}
      {activeTab === "apis" && <ApisTab />}
      {activeTab === "code" && <CodeTab />}
      {activeTab === "comparison" && <ComparisonTab />}
    </div>
  );
}
