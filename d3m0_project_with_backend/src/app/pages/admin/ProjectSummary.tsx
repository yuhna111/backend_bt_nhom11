import { useState } from "react";
import {
  Monitor, Server, Database, Code2, GitCompare, Users, FileText,
  BarChart2, Shield, Zap, CheckCircle2, Clock, Layers, ArrowRight,
  Star, BookOpen, GraduationCap, Award, ChevronRight, Globe,
  Terminal, Package, Cpu, Lock, Table, TrendingUp, AlertCircle,
} from "lucide-react";

/* ─── helpers ─── */
function Section({ title, icon: Icon, color = "#DA251D", children }: {
  title: string; icon: React.ElementType; color?: string; children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="flex items-center gap-3 px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: `${color}0a` }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}20` }}>
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
        <h2 className="text-white" style={{ fontWeight: 700 }}>{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function Tag({ children, color = "#DA251D" }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs" style={{ background: `${color}18`, color, border: `1px solid ${color}35`, fontWeight: 600 }}>
      {children}
    </span>
  );
}

function StatCard({ label, value, sub, icon: Icon, color }: { label: string; value: string; sub?: string; icon: React.ElementType; color: string }) {
  return (
    <div className="rounded-xl p-4 flex items-center gap-4" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}25` }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}18` }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
        <p className="text-xl" style={{ color, fontWeight: 800 }}>{value}</p>
        {sub && <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{sub}</p>}
      </div>
    </div>
  );
}

function CheckItem({ text, done = true }: { text: string; done?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      {done
        ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#34d399" }} />
        : <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#fbbf24" }} />}
      <span className="text-sm" style={{ color: done ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.5)" }}>{text}</span>
    </li>
  );
}

/* ─── SLIDES ─── */

function SlideOverview() {
  return (
    <div className="space-y-5">
      {/* Hero */}
      <div className="rounded-2xl p-8 text-center" style={{ background: "linear-gradient(135deg, rgba(218,37,29,0.2) 0%, rgba(26,26,60,0.9) 60%, rgba(15,15,26,1) 100%)", border: "1px solid rgba(218,37,29,0.3)" }}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs" style={{ background: "rgba(218,37,29,0.15)", color: "#DA251D", border: "1px solid rgba(218,37,29,0.3)", fontWeight: 700 }}>
          🎓 BÁO CÁO DỰ ÁN MÔN HỌC
        </div>
        <h1 className="text-white mb-2" style={{ fontSize: "1.8rem", fontWeight: 800, lineHeight: 1.3 }}>
          Hệ thống Thi Trắc nghiệm Trực tuyến
        </h1>
        <p className="mb-1" style={{ color: "#DA251D", fontWeight: 700 }}>PTIT Online Exam System</p>
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
          Học viện Công nghệ Bưu chính Viễn thông (PTIT)
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {["React + TypeScript", "Node.js + Express", "MySQL 8.0", "JWT Auth", "REST API", "MVC Pattern"].map(t => (
            <Tag key={t} color="#DA251D">{t}</Tag>
          ))}
        </div>
      </div>

      {/* Stats tổng */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Màn hình Frontend" value="12+" sub="Pages & Components" icon={Monitor} color="#60a5fa" />
        <StatCard label="API Endpoints" value="24" sub="RESTful API" icon={Server} color="#DA251D" />
        <StatCard label="Bảng Database" value="5" sub="MySQL Relations" icon={Database} color="#34d399" />
        <StatCard label="Tổng dòng code" value="3000+" sub="TypeScript + JS" icon={Code2} color="#f472b6" />
      </div>

      {/* Mục tiêu */}
      <Section title="Mục tiêu dự án" icon={Star} color="#fbbf24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Monitor, color: "#60a5fa", title: "Frontend hoàn chỉnh", desc: "Xây dựng giao diện sinh viên và admin với React, giao diện PTIT đỏ-trắng đặc trưng, đồng hồ đếm ngược, export PDF/Excel" },
            { icon: Server, color: "#DA251D", title: "Thiết kế Backend", desc: "Phát triển backend Node.js + Express theo mô hình MVC, thiết kế 24 API RESTful với input/output cụ thể" },
            { icon: GitCompare, color: "#34d399", title: "So sánh phương pháp", desc: "Phân tích và so sánh giữa Manual Coding và Vibe Coding (AI-assisted) về tốc độ, chất lượng, bảo mật" },
          ].map((m, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${m.color}20` }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: `${m.color}18` }}>
                <m.icon className="w-4 h-4" style={{ color: m.color }} />
              </div>
              <p className="text-sm text-white mb-2" style={{ fontWeight: 700 }}>{m.title}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SlideFrontend() {
  const pages = [
    { group: "👨‍🎓 Giao diện Sinh viên", color: "#60a5fa", items: [
      { name: "Trang Đăng nhập", path: "/login", desc: "Đăng nhập bằng email/mật khẩu, validation, redirect theo role" },
      { name: "Dashboard", path: "/", desc: "Chào mừng, thống kê cá nhân, kỳ thi sắp tới" },
      { name: "Danh sách kỳ thi", path: "/exams", desc: "Lọc theo loại (midterm/final/practice), trạng thái, tìm kiếm" },
      { name: "Làm bài thi", path: "/exams/:id/take", desc: "Đồng hồ đếm ngược, chọn đáp án, highlight câu chưa làm, nộp bài" },
      { name: "Kết quả chi tiết", path: "/exams/:id/result", desc: "Điểm số, đáp án đúng/sai, giải thích từng câu, xem lại" },
    ]},
    { group: "🛡️ Giao diện Admin", color: "#DA251D", items: [
      { name: "Admin Login", path: "/admin/login", desc: "Đăng nhập riêng biệt cho quản trị viên" },
      { name: "Dashboard Admin", path: "/admin", desc: "Thống kê tổng quan: sinh viên, kỳ thi, điểm TB, biểu đồ" },
      { name: "Quản lý kỳ thi", path: "/admin/exams", desc: "CRUD kỳ thi, tạo đề thi, import câu hỏi từ Excel" },
      { name: "Chỉnh sửa đề thi", path: "/admin/exams/:id/edit", desc: "Thêm/sửa/xóa câu hỏi, preview đề thi" },
      { name: "Quản lý người dùng", path: "/admin/users", desc: "Danh sách sinh viên, kích hoạt/khóa tài khoản" },
      { name: "Thống kê & báo cáo", path: "/admin/stats", desc: "Recharts biểu đồ, export Excel/PDF kết quả" },
      { name: "Kết quả sinh viên", path: "/admin/student-results", desc: "Xem kết quả chi tiết từng sinh viên, lọc theo kỳ thi" },
    ]},
  ];

  const techs = [
    { name: "React 18 + TypeScript", icon: "⚛️", desc: "Component-based UI" },
    { name: "React Router v7", icon: "🔀", desc: "SPA routing, loader, redirect" },
    { name: "Tailwind CSS v4", icon: "🎨", desc: "Utility-first styling" },
    { name: "shadcn/ui", icon: "🧩", desc: "Accessible UI components" },
    { name: "Recharts", icon: "📊", desc: "Biểu đồ thống kê" },
    { name: "Lucide Icons", icon: "✨", desc: "Icon library" },
    { name: "xlsx (SheetJS)", icon: "📄", desc: "Import/Export Excel" },
    { name: "jsPDF", icon: "📑", desc: "Xuất báo cáo PDF" },
  ];

  return (
    <div className="space-y-5">
      <Section title="Frontend – Giao diện người dùng" icon={Monitor} color="#60a5fa">
        <div className="space-y-4">
          {pages.map((group, gi) => (
            <div key={gi}>
              <p className="text-sm mb-3" style={{ color: group.color, fontWeight: 700 }}>{group.group}</p>
              <div className="space-y-2">
                {group.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: group.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm text-white" style={{ fontWeight: 600 }}>{item.name}</span>
                        <code className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(0,0,0,0.3)", color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>{item.path}</code>
                      </div>
                      <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Công nghệ Frontend sử dụng" icon={Package} color="#f472b6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {techs.map((t, i) => (
            <div key={i} className="p-3 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-xl mb-1">{t.icon}</p>
              <p className="text-xs text-white mb-0.5" style={{ fontWeight: 600 }}>{t.name}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tính năng nổi bật" icon={Star} color="#fbbf24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { icon: Clock, color: "#fbbf24", title: "Đồng hồ đếm ngược", desc: "Auto-submit khi hết giờ, warning khi còn 5 phút" },
            { icon: Shield, color: "#DA251D", title: "Phân quyền 2 role", desc: "Student và Admin với routes bảo vệ bằng localStorage JWT" },
            { icon: FileText, color: "#60a5fa", title: "Import Excel", desc: "Admin import câu hỏi từ file .xlsx, parse tự động" },
            { icon: BarChart2, color: "#34d399", title: "Biểu đồ thống kê", desc: "Bar chart, Line chart, Area chart bằng Recharts" },
            { icon: TrendingUp, color: "#f472b6", title: "Export PDF/Excel", desc: "Xuất báo cáo kết quả thi, danh sách sinh viên" },
            { icon: GraduationCap, color: "#818cf8", title: "Xem lại đáp án", desc: "Sinh viên xem kết quả chi tiết, giải thích từng câu" },
          ].map((f, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${f.color}20` }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${f.color}18` }}>
                <f.icon className="w-4 h-4" style={{ color: f.color }} />
              </div>
              <div>
                <p className="text-sm text-white" style={{ fontWeight: 600 }}>{f.title}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SlideBackend() {
  const flow = ["Client (React)", "HTTP/HTTPS", "Express Router", "Middleware\n(JWT, isAdmin)", "Controller\n(Business Logic)", "Model\n(SQL Query)", "MySQL DB"];

  return (
    <div className="space-y-5">
      <Section title="Backend – Kiến trúc & Thiết kế" icon={Server} color="#DA251D">
        {/* Stack */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          {[
            { icon: "🟢", name: "Node.js 18+", sub: "Runtime" },
            { icon: "⚡", name: "Express 4", sub: "Web Framework" },
            { icon: "🔐", name: "JWT", sub: "Authentication" },
            { icon: "🔒", name: "bcryptjs", sub: "Password Hash" },
            { icon: "🐬", name: "mysql2", sub: "DB Driver" },
            { icon: "🌐", name: "CORS", sub: "Cross-Origin" },
            { icon: "⚙️", name: "dotenv", sub: "Config" },
            { icon: "📄", name: "xlsx", sub: "Excel Import" },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <span className="text-lg">{t.icon}</span>
              <div>
                <p className="text-xs text-white" style={{ fontWeight: 700 }}>{t.name}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{t.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Request Flow */}
        <div className="mb-5">
          <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: "0.08em" }}>LUỒNG XỬ LÝ REQUEST</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {flow.map((step, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="px-3 py-2 rounded-lg text-xs text-center" style={{
                  background: i === 0 ? "rgba(218,37,29,0.2)" : i === flow.length - 1 ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.06)",
                  color: i === 0 ? "#DA251D" : i === flow.length - 1 ? "#34d399" : "rgba(255,255,255,0.7)",
                  border: `1px solid ${i === 0 ? "rgba(218,37,29,0.3)" : i === flow.length - 1 ? "rgba(52,211,153,0.3)" : "rgba(255,255,255,0.08)"}`,
                  fontWeight: 600, whiteSpace: "pre-line", lineHeight: 1.4
                }}>{step}</div>
                {i < flow.length - 1 && <ArrowRight className="w-3 h-3 flex-shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />}
              </div>
            ))}
          </div>
        </div>

        {/* MVC Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { name: "Routes", icon: ArrowRight, color: "#f0db4f", desc: "Định nghĩa URL endpoint, ánh xạ tới Controller", example: "GET /api/exams → examController.getAll" },
            { name: "Middleware", icon: Shield, color: "#818cf8", desc: "Xác thực JWT, kiểm tra quyền admin, validate input", example: "authenticateToken → isAdmin → next()" },
            { name: "Controllers", icon: Cpu, color: "#34d399", desc: "Xử lý business logic, gọi Model, trả JSON response", example: "examController.create(req, res)" },
            { name: "Models", icon: Database, color: "#60a5fa", desc: "Tương tác MySQL bằng SQL thuần, CRUD operations", example: "SELECT * FROM exams WHERE id = ?" },
          ].map((m, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${m.color}25` }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${m.color}20` }}>
                  <m.icon className="w-3.5 h-3.5" style={{ color: m.color }} />
                </div>
                <span className="text-sm text-white" style={{ fontWeight: 700 }}>{m.name}</span>
              </div>
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{m.desc}</p>
              <code className="text-xs px-2 py-1 rounded block" style={{ background: "rgba(0,0,0,0.4)", color: m.color, fontFamily: "monospace" }}>{m.example}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Database – Thiết kế 5 bảng" icon={Database} color="#34d399">
        <div className="space-y-3">
          {[
            { table: "users", icon: "👤", color: "#60a5fa", cols: 11, desc: "Lưu sinh viên & admin. Có role, status, password_hash bcrypt", keys: ["id (PK)", "email (UNIQUE)", "student_id (UNIQUE)", "role ENUM", "password_hash"] },
            { table: "exams", icon: "📝", color: "#f472b6", cols: 13, desc: "Thông tin kỳ thi. Liên kết users qua created_by", keys: ["id (PK)", "exam_type ENUM", "access_type ENUM", "status ENUM", "created_by (FK→users)"] },
            { table: "questions", icon: "❓", color: "#a78bfa", cols: 10, desc: "Câu hỏi trắc nghiệm 4 đáp án. Cascade delete khi xóa exam", keys: ["id (PK)", "exam_id (FK→exams)", "correct_answer ENUM(A,B,C,D)", "explanation TEXT"] },
            { table: "exam_results", icon: "📊", color: "#34d399", cols: 10, desc: "Kết quả thi, điểm số, đáp án JSON. Unique user+exam", keys: ["id (PK)", "user_id (FK)", "exam_id (FK)", "score DECIMAL(4,2)", "answers_json JSON", "UNIQUE(user_id,exam_id)"] },
            { table: "exam_sessions", icon: "⏱️", color: "#fb923c", cols: 7, desc: "Quản lý phiên thi, chống gian lận, track thời gian", keys: ["id (PK)", "user_id (FK)", "exam_id (FK)", "token UNIQUE", "is_submitted BOOL"] },
          ].map((t, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${t.color}25` }}>
              <div className="flex items-start gap-3">
                <span className="text-xl">{t.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <code className="text-sm" style={{ color: t.color, fontFamily: "monospace", fontWeight: 700 }}>{t.table}</code>
                    <span className="text-xs px-2 py-0.5 rounded" style={{ background: `${t.color}15`, color: t.color }}>{t.cols} cột</span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{t.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {t.keys.map((k, ki) => (
                      <code key={ki} className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(0,0,0,0.3)", color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>{k}</code>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SlideAPIs() {
  const groups = [
    { tag: "🔐 Auth", color: "#fb923c", count: 5, apis: [
      { method: "POST", path: "/api/auth/login", desc: "Đăng nhập, trả về JWT token" },
      { method: "POST", path: "/api/auth/admin/login", desc: "Đăng nhập admin" },
      { method: "POST", path: "/api/auth/register", desc: "Đăng ký sinh viên mới" },
      { method: "POST", path: "/api/auth/logout", desc: "Đăng xuất, invalidate token" },
      { method: "GET", path: "/api/auth/me", desc: "Lấy thông tin user hiện tại" },
    ]},
    { tag: "👥 Users", color: "#60a5fa", count: 6, apis: [
      { method: "GET", path: "/api/users", desc: "Danh sách sinh viên (có lọc, phân trang)" },
      { method: "GET", path: "/api/users/:id", desc: "Chi tiết một sinh viên" },
      { method: "POST", path: "/api/users", desc: "Tạo tài khoản mới (admin)" },
      { method: "PUT", path: "/api/users/:id", desc: "Cập nhật thông tin" },
      { method: "DELETE", path: "/api/users/:id", desc: "Xóa tài khoản" },
      { method: "GET", path: "/api/users/:id/results", desc: "Kết quả thi của sinh viên" },
    ]},
    { tag: "📝 Exams", color: "#f472b6", count: 7, apis: [
      { method: "GET", path: "/api/exams", desc: "Danh sách kỳ thi (lọc status, type)" },
      { method: "GET", path: "/api/exams/:id", desc: "Chi tiết kỳ thi" },
      { method: "POST", path: "/api/exams", desc: "Tạo kỳ thi mới (admin)" },
      { method: "PUT", path: "/api/exams/:id", desc: "Cập nhật kỳ thi (admin)" },
      { method: "DELETE", path: "/api/exams/:id", desc: "Xóa kỳ thi (admin)" },
      { method: "GET", path: "/api/exams/:id/questions", desc: "Lấy câu hỏi (admin có đáp án)" },
      { method: "POST", path: "/api/exams/:id/questions", desc: "Nhập câu hỏi, hỗ trợ Excel" },
    ]},
    { tag: "📊 Results", color: "#34d399", count: 4, apis: [
      { method: "POST", path: "/api/exams/:id/start", desc: "Bắt đầu phiên thi, tạo session" },
      { method: "POST", path: "/api/exams/:id/submit", desc: "Nộp bài, tính điểm tự động" },
      { method: "GET", path: "/api/exams/:id/results", desc: "Kết quả tất cả sinh viên (admin)" },
      { method: "GET", path: "/api/results/:id", desc: "Chi tiết kết quả, đáp án đúng/sai" },
    ]},
    { tag: "📈 Stats", color: "#38bdf8", count: 2, apis: [
      { method: "GET", path: "/api/stats/overview", desc: "Thống kê tổng quan hệ thống" },
      { method: "GET", path: "/api/stats/monthly", desc: "Thống kê theo tháng" },
    ]},
  ];

  const methodColor: Record<string, string> = {
    GET: "#60a5fa", POST: "#34d399", PUT: "#fbbf24", DELETE: "#f87171", PATCH: "#a78bfa"
  };

  return (
    <div className="space-y-5">
      {/* Summary row */}
      <div className="grid grid-cols-5 gap-3">
        {groups.map((g) => (
          <div key={g.tag} className="rounded-xl p-4 text-center" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${g.color}30` }}>
            <p className="text-lg mb-1">{g.tag.split(" ")[0]}</p>
            <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>{g.tag.slice(2)}</p>
            <p style={{ color: g.color, fontWeight: 800, fontSize: "1.25rem" }}>{g.count}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4 flex items-center gap-4" style={{ background: "rgba(218,37,29,0.08)", border: "1px solid rgba(218,37,29,0.2)" }}>
        <span style={{ fontSize: "2rem", fontWeight: 800, color: "#DA251D" }}>24</span>
        <div>
          <p className="text-white" style={{ fontWeight: 700 }}>Tổng số API Endpoints thiết kế</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>RESTful API · JSON · JWT Bearer Token · HTTP Status Codes chuẩn</p>
        </div>
      </div>

      {groups.map((group) => (
        <Section key={group.tag} title={`${group.tag} – ${group.count} endpoints`} icon={Server} color={group.color}>
          <div className="space-y-2">
            {group.apis.map((api, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <span className="text-xs px-2 py-1 rounded w-16 text-center flex-shrink-0" style={{ background: `${methodColor[api.method]}18`, color: methodColor[api.method], fontWeight: 700 }}>{api.method}</span>
                <code className="text-sm flex-shrink-0" style={{ color: "rgba(255,255,255,0.8)", fontFamily: "monospace", minWidth: "220px" }}>{api.path}</code>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{api.desc}</span>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </div>
  );
}

function SlideComparison() {
  const tableRows = [
    { criteria: "Tốc độ phát triển", manual: "3–5 ngày/feature", vibe: "2–4 giờ/feature", winner: "vibe" },
    { criteria: "Chất lượng code", manual: "Cao, kiểm soát chặt", vibe: "Tốt, cần review kỹ", winner: "manual" },
    { criteria: "Hiểu biết sâu", manual: "Hiểu từng dòng", vibe: "Cần verify lại logic", winner: "manual" },
    { criteria: "Xử lý lỗi", manual: "Toàn diện, chủ động", vibe: "Có thể thiếu edge case", winner: "manual" },
    { criteria: "Documentation", manual: "Tốn thời gian viết", vibe: "AI tạo nhanh, đầy đủ", winner: "vibe" },
    { criteria: "Bảo mật", manual: "Kiểm soát chủ động", vibe: "Cần audit JWT, SQL injection", winner: "manual" },
    { criteria: "Chi phí nhân lực", manual: "Cao (nhiều giờ công)", vibe: "Thấp, AI hỗ trợ nhiều", winner: "vibe" },
    { criteria: "Tùy biến linh hoạt", manual: "Hoàn toàn tự do", vibe: "Phụ thuộc AI output", winner: "manual" },
    { criteria: "Phù hợp dự án", manual: "Production lớn", vibe: "MVP, prototype, học tập", winner: "vibe" },
    { criteria: "Kết quả dự án này", manual: "Cần 2–3 tuần", vibe: "Hoàn thành trong 2 ngày ✓", winner: "vibe" },
  ];

  return (
    <div className="space-y-5">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={{ background: "rgba(96,165,250,0.08)", border: "2px solid rgba(96,165,250,0.25)" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(96,165,250,0.15)" }}>
              <Code2 className="w-5 h-5" style={{ color: "#60a5fa" }} />
            </div>
            <div>
              <p className="text-white" style={{ fontWeight: 700 }}>Manual Coding</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Lập trình thủ công 100%</p>
            </div>
          </div>
          <ul className="space-y-2">
            {["Kiểm soát hoàn toàn từng dòng code", "Hiểu sâu logic, dễ debug", "Bảo mật & chất lượng cao nhất", "Phù hợp hệ thống production lớn"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#60a5fa" }} />
                {p}
              </li>
            ))}
            <hr style={{ borderColor: "rgba(255,255,255,0.06)", margin: "8px 0" }} />
            {["Tốn rất nhiều thời gian", "Chi phí nhân lực cao"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl p-5" style={{ background: "rgba(52,211,153,0.08)", border: "2px solid rgba(52,211,153,0.25)" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(52,211,153,0.15)" }}>
              <Zap className="w-5 h-5" style={{ color: "#34d399" }} />
            </div>
            <div>
              <p className="text-white" style={{ fontWeight: 700 }}>Vibe Coding (AI-assisted)</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Claude / ChatGPT hỗ trợ</p>
            </div>
          </div>
          <ul className="space-y-2">
            {["Tốc độ phát triển cực nhanh (5–10x)", "Tạo boilerplate & docs tức thì", "Phù hợp MVP, prototype, học tập", "Hoàn thành 24 APIs trong 2 ngày"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#34d399" }} />
                {p}
              </li>
            ))}
            <hr style={{ borderColor: "rgba(255,255,255,0.06)", margin: "8px 0" }} />
            {["Cần review kỹ lưỡng", "Có thể thiếu edge case"].map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Table */}
      <Section title="Bảng so sánh 10 tiêu chí" icon={GitCompare} color="#818cf8">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <th className="text-left py-3 px-4 text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Tiêu chí đánh giá</th>
                <th className="text-left py-3 px-4 text-xs" style={{ color: "#60a5fa", fontWeight: 600 }}>✏️ Manual Coding</th>
                <th className="text-left py-3 px-4 text-xs" style={{ color: "#34d399", fontWeight: 600 }}>⚡ Vibe Coding</th>
                <th className="text-center py-3 px-4 text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Tốt hơn</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td className="py-3 px-4 text-sm" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{row.criteria}</td>
                  <td className="py-3 px-4 text-xs" style={{ color: row.winner === "manual" ? "#60a5fa" : "rgba(255,255,255,0.45)" }}>{row.manual}</td>
                  <td className="py-3 px-4 text-xs" style={{ color: row.winner === "vibe" ? "#34d399" : "rgba(255,255,255,0.45)" }}>{row.vibe}</td>
                  <td className="py-3 px-4 text-center">
                    {row.winner === "manual"
                      ? <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(96,165,250,0.15)", color: "#60a5fa" }}>Manual</span>
                      : <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}>Vibe Coding</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Kết luận */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(218,37,29,0.08)", border: "1px solid rgba(218,37,29,0.2)" }}>
        <h3 className="text-white flex items-center gap-2 mb-4" style={{ fontWeight: 700 }}>
          <Award className="w-5 h-5" style={{ color: "#DA251D" }} />
          Kết luận & Khuyến nghị
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: GraduationCap, color: "#34d399", title: "Dự án học tập (như dự án này)", rec: "→ Vibe Coding là lựa chọn tối ưu", desc: "Hoàn thành nhanh, đủ chất lượng demo, tập trung vào hiểu kiến trúc thay vì viết boilerplate" },
            { icon: Globe, color: "#fbbf24", title: "Dự án thực tế vừa & nhỏ", rec: "→ Kết hợp cả hai", desc: "Vibe Coding cho scaffold & docs, Manual Coding cho business logic & bảo mật quan trọng" },
            { icon: Shield, color: "#60a5fa", title: "Hệ thống production lớn", rec: "→ Manual Coding là chính", desc: "Kiểm soát chất lượng, bảo mật, test coverage. AI chỉ dùng để gợi ý và review" },
          ].map((c, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(0,0,0,0.25)", border: `1px solid ${c.color}25` }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: `${c.color}18` }}>
                <c.icon className="w-4 h-4" style={{ color: c.color }} />
              </div>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>{c.title}</p>
              <p className="text-sm mb-2" style={{ color: c.color, fontWeight: 700 }}>{c.rec}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideConclusion() {
  const checklist = [
    { cat: "Frontend", color: "#60a5fa", items: [
      "✅ Giao diện sinh viên: Login, Dashboard, Danh sách thi, Làm bài, Kết quả",
      "✅ Giao diện admin: Dashboard, CRUD kỳ thi, Quản lý users, Thống kê",
      "✅ Đồng hồ đếm ngược, auto-submit khi hết giờ",
      "✅ Import câu hỏi từ Excel (xlsx)",
      "✅ Export báo cáo PDF + Excel",
      "✅ Biểu đồ thống kê Recharts",
      "✅ Phân quyền Student / Admin với route guard",
      "✅ Responsive design, font Montserrat, màu PTIT #DA251D",
    ]},
    { cat: "Backend Design", color: "#DA251D", items: [
      "✅ Kiến trúc MVC đầy đủ: Routes → Middleware → Controller → Model",
      "✅ Database schema 5 bảng, quan hệ FK, index tối ưu",
      "✅ SQL Script tạo database hoàn chỉnh",
      "✅ 24 API endpoints thiết kế chi tiết input/output",
      "✅ JWT Authentication + bcrypt password hashing",
      "✅ Middleware: authenticateToken, isAdmin, validateInput",
      "✅ Code mẫu 9 files: config, models, controllers, routes, app.js",
      "✅ Hướng dẫn khởi chạy 6 bước",
    ]},
    { cat: "Báo cáo & So sánh", color: "#34d399", items: [
      "✅ So sánh Manual Coding vs Vibe Coding (10 tiêu chí)",
      "✅ Code thực tế side-by-side cùng một feature",
      "✅ Kết luận và khuyến nghị theo từng loại dự án",
      "✅ Trang Backend Docs tích hợp trong Admin panel để demo",
    ]},
  ];

  const timeline = [
    { phase: "Ngày 1 – Sáng", task: "Setup React, routing, thiết kế UI/UX", done: true },
    { phase: "Ngày 1 – Chiều", task: "Frontend sinh viên: Login, ExamList, TakeExam, Result", done: true },
    { phase: "Ngày 2 – Sáng", task: "Frontend admin: Dashboard, CRUD exams, Users, Stats", done: true },
    { phase: "Ngày 2 – Chiều", task: "Backend: Database schema, 24 APIs, MVC code, So sánh", done: true },
    { phase: "Ngày 2 – Tối", task: "Tổng kết, trang báo cáo, chuẩn bị demo", done: true },
  ];

  return (
    <div className="space-y-5">
      {/* Completed checklist */}
      <Section title="Tổng kết những gì đã hoàn thành" icon={CheckCircle2} color="#34d399">
        <div className="space-y-5">
          {checklist.map((cat, ci) => (
            <div key={ci}>
              <p className="text-xs mb-3 flex items-center gap-2" style={{ color: cat.color, fontWeight: 700 }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs" style={{ background: cat.color, fontSize: "10px" }}>{ci + 1}</span>
                {cat.cat}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {cat.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs p-2.5 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.7)" }}>
                    <span className="flex-shrink-0">{item.slice(0, 2)}</span>
                    <span>{item.slice(3)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section title="Timeline thực hiện dự án" icon={Clock} color="#fbbf24">
        <div className="space-y-2">
          {timeline.map((t, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: t.done ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.05)", border: "2px solid #34d399" }}>
                <CheckCircle2 className="w-3 h-3" style={{ color: "#34d399" }} />
              </div>
              <div className="flex-1 min-w-0 flex items-center gap-3 flex-wrap">
                <span className="text-xs px-2 py-0.5 rounded flex-shrink-0" style={{ background: "rgba(251,191,36,0.15)", color: "#fbbf24", fontWeight: 600 }}>{t.phase}</span>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>{t.task}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Kịch bản demo */}
      <Section title="Kịch bản demo báo cáo (15–20 phút)" icon={BookOpen} color="#818cf8">
        <div className="space-y-2">
          {[
            { time: "0–3 phút", step: "Giới thiệu", desc: "Trình bày mục tiêu, công nghệ, kiến trúc hệ thống" },
            { time: "3–7 phút", step: "Demo Frontend SV", desc: "Đăng nhập → Dashboard → Xem kỳ thi → Làm bài thi (đồng hồ đếm ngược) → Nộp bài → Xem kết quả chi tiết" },
            { time: "7–10 phút", step: "Demo Admin Panel", desc: "Đăng nhập admin → Dashboard stats → Quản lý kỳ thi CRUD → Quản lý users → Thống kê biểu đồ" },
            { time: "10–13 phút", step: "Backend Docs", desc: "Admin → Backend Docs → Tab Kiến trúc → Tab Database (ERD, 5 bảng) → Tab 24 APIs (click expand vài API)" },
            { time: "13–16 phút", step: "Code MVC", desc: "Tab Code MVC → giải thích database.js, Exam model, auth middleware, controller, routes, app.js" },
            { time: "16–20 phút", step: "So sánh & Kết luận", desc: "Tab So sánh → Bảng 10 tiêu chí → Code side-by-side → Kết luận, Q&A" },
          ].map((s, i) => (
            <div key={i} className="flex items-start gap-4 p-3.5 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="flex flex-col items-center gap-1 flex-shrink-0" style={{ minWidth: "80px" }}>
                <span className="text-xs px-2 py-0.5 rounded text-center" style={{ background: "rgba(129,140,248,0.15)", color: "#818cf8", fontWeight: 700 }}>{s.time}</span>
              </div>
              <div>
                <p className="text-sm text-white" style={{ fontWeight: 600 }}>{s.step}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Final message */}
      <div className="rounded-2xl p-6 text-center" style={{ background: "linear-gradient(135deg, rgba(218,37,29,0.15), rgba(26,26,46,0.9))", border: "1px solid rgba(218,37,29,0.3)" }}>
        <div className="text-4xl mb-3">🎓</div>
        <h3 className="text-white mb-2" style={{ fontWeight: 800, fontSize: "1.2rem" }}>Sẵn sàng để báo cáo!</h3>
        <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.7, maxWidth: "500px", margin: "0 auto 1rem" }}>
          Dự án đã hoàn thiện đầy đủ cả Frontend và thiết kế Backend. 
          Hãy tự tin trình bày – bạn đã làm rất tốt! 💪
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Tag color="#34d399">✅ Frontend hoàn chỉnh</Tag>
          <Tag color="#DA251D">✅ 24 APIs thiết kế</Tag>
          <Tag color="#60a5fa">✅ Database 5 bảng</Tag>
          <Tag color="#fbbf24">✅ Code MVC mẫu</Tag>
          <Tag color="#818cf8">✅ So sánh đầy đủ</Tag>
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN ─── */
const slides = [
  { id: "overview", label: "Tổng quan", icon: Star, number: "01" },
  { id: "frontend", label: "Frontend", icon: Monitor, number: "02" },
  { id: "backend", label: "Backend & DB", icon: Database, number: "03" },
  { id: "apis", label: "24 APIs", icon: Server, number: "04" },
  { id: "comparison", label: "So sánh", icon: GitCompare, number: "05" },
  { id: "conclusion", label: "Tổng kết", icon: Award, number: "06" },
];

export function ProjectSummary() {
  const [active, setActive] = useState("overview");
  const activeIdx = slides.findIndex(s => s.id === active);

  const prev = () => activeIdx > 0 && setActive(slides[activeIdx - 1].id);
  const next = () => activeIdx < slides.length - 1 && setActive(slides[activeIdx + 1].id);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, rgba(218,37,29,0.18), rgba(26,26,46,0.95))", border: "1px solid rgba(218,37,29,0.3)" }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(218,37,29,0.2)", border: "1px solid rgba(218,37,29,0.3)" }}>
              <Award className="w-5 h-5" style={{ color: "#DA251D" }} />
            </div>
            <div>
              <h1 className="text-white" style={{ fontWeight: 800 }}>Tổng kết dự án – Slide báo cáo</h1>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>PTIT Online Exam System · {slides.length} phần trình bày</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={prev} disabled={activeIdx === 0}
              className="px-4 py-2 rounded-xl text-sm transition-all disabled:opacity-30"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.1)" }}>
              ← Trước
            </button>
            <span className="text-sm px-3" style={{ color: "rgba(255,255,255,0.5)" }}>{activeIdx + 1} / {slides.length}</span>
            <button onClick={next} disabled={activeIdx === slides.length - 1}
              className="px-4 py-2 rounded-xl text-sm transition-all disabled:opacity-30"
              style={{ background: "rgba(218,37,29,0.2)", color: "#DA251D", border: "1px solid rgba(218,37,29,0.3)" }}>
              Tiếp →
            </button>
          </div>
        </div>
      </div>

      {/* Slide nav */}
      <div className="flex flex-wrap gap-2">
        {slides.map(({ id, label, icon: Icon, number }) => {
          const isActive = active === id;
          const isDone = slides.findIndex(s => s.id === id) < activeIdx;
          return (
            <button key={id} onClick={() => setActive(id)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all"
              style={{
                background: isActive ? "rgba(218,37,29,0.15)" : "rgba(255,255,255,0.04)",
                color: isActive ? "#DA251D" : isDone ? "rgba(52,211,153,0.8)" : "rgba(255,255,255,0.45)",
                border: `1px solid ${isActive ? "rgba(218,37,29,0.3)" : isDone ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.07)"}`,
                fontWeight: isActive ? 700 : 400,
              }}>
              <span className="text-xs" style={{ color: "inherit", opacity: 0.6 }}>{number}</span>
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
              {isDone && <CheckCircle2 className="w-3 h-3" style={{ color: "#34d399" }} />}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div>
        {active === "overview" && <SlideOverview />}
        {active === "frontend" && <SlideFrontend />}
        {active === "backend" && <SlideBackend />}
        {active === "apis" && <SlideAPIs />}
        {active === "comparison" && <SlideComparison />}
        {active === "conclusion" && <SlideConclusion />}
      </div>

      {/* Bottom nav */}
      <div className="flex justify-between items-center pt-2">
        <button onClick={prev} disabled={activeIdx === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all disabled:opacity-30"
          style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
          ← {activeIdx > 0 ? slides[activeIdx - 1].label : ""}
        </button>
        <div className="flex gap-1.5">
          {slides.map((s, i) => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className="w-2 h-2 rounded-full transition-all"
              style={{ background: s.id === active ? "#DA251D" : "rgba(255,255,255,0.2)", transform: s.id === active ? "scale(1.3)" : "scale(1)" }} />
          ))}
        </div>
        <button onClick={next} disabled={activeIdx === slides.length - 1}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all disabled:opacity-30"
          style={{ background: "rgba(218,37,29,0.15)", color: "#DA251D", border: "1px solid rgba(218,37,29,0.25)" }}>
          {activeIdx < slides.length - 1 ? slides[activeIdx + 1].label : ""} →
        </button>
      </div>
    </div>
  );
}