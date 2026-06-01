import { useState } from "react";
import { mockStudents, Student, UserStatus } from "../../data/mockData";
import {
  Plus, Search, Edit2, Trash2, X, ChevronUp, ChevronDown,
  User, Mail, IdCard, GraduationCap, BookOpen,
} from "lucide-react";

const CARD_BG = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const TEXT_DIM = "rgba(255,255,255,0.45)";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-all";
const inputStyle = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#fff",
};

type FormData = Omit<Student, "id" | "examsCompleted" | "avgScore">;

const emptyForm: FormData = {
  name: "", studentId: "", email: "", faculty: "", class: "", status: "active",
};

const faculties = [
  "Công nghệ thông tin",
  "Kỹ thuật điện tử",
  "Quản trị kinh doanh",
  "Kỹ thuật viễn thông",
  "Điện tử - Viễn thông",
];

function FormField({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div>
      <label className="block text-xs mb-1.5" style={{ color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{label}</label>
      {children}
      {error && <p className="mt-1 text-xs" style={{ color: "#f87171" }}>⚠ {error}</p>}
    </div>
  );
}

export function AdminUsers() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<UserStatus | "all">("all");
  const [filterFaculty, setFilterFaculty] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [sortField, setSortField] = useState<keyof Student>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const setField = <K extends keyof FormData>(k: K, v: FormData[K]) =>
    setFormData((p) => ({ ...p, [k]: v }));

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const filtered = students
    .filter((s) => {
      const q = search.toLowerCase();
      const matchQ = !q || s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      const matchS = filterStatus === "all" || s.status === filterStatus;
      const matchF = filterFaculty === "all" || s.faculty === filterFaculty;
      return matchQ && matchS && matchF;
    })
    .sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (av === undefined || bv === undefined) return 0;
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const openAdd = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEdit = (s: Student) => {
    setEditingId(s.id);
    setFormData({ name: s.name, studentId: s.studentId, email: s.email, faculty: s.faculty, class: s.class, status: s.status });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = (): boolean => {
    const errs: typeof formErrors = {};
    if (!formData.name.trim()) errs.name = "Vui lòng nhập họ và tên";
    if (!formData.studentId.trim()) errs.studentId = "Vui lòng nhập mã sinh viên";
    if (!formData.email.trim()) errs.email = "Vui lòng nhập email";
    else if (!validateEmail(formData.email)) errs.email = "Email không đúng định dạng";
    if (!formData.faculty.trim()) errs.faculty = "Vui lòng chọn khoa";
    if (!formData.class.trim()) errs.class = "Vui lòng nhập lớp";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editingId) {
      setStudents((prev) => prev.map((s) => s.id === editingId ? { ...s, ...formData } : s));
    } else {
      const newS: Student = { ...formData, id: Date.now().toString(), examsCompleted: 0, avgScore: 0 };
      setStudents((prev) => [newS, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setDeleteConfirm(null);
  };

  const toggleSort = (field: keyof Student) => {
    if (sortField === field) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
  };

  const SortIcon = ({ field }: { field: keyof Student }) => (
    sortField === field
      ? (sortDir === "asc" ? <ChevronUp className="w-3 h-3 inline" /> : <ChevronDown className="w-3 h-3 inline" />)
      : <ChevronUp className="w-3 h-3 inline opacity-20" />
  );

  const uniqueFaculties = [...new Set(students.map((s) => s.faculty))];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-white mb-1" style={{ fontSize: "1.4rem", fontWeight: 700 }}>Quản lý người dùng</h1>
          <p className="text-sm" style={{ color: TEXT_DIM }}>Thêm, chỉnh sửa và xóa tài khoản sinh viên</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm flex-shrink-0 transition-all active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg,#DA251D,#b51d16)", boxShadow: "0 4px 14px rgba(218,37,29,0.3)", fontWeight: 600 }}
        >
          <Plus className="w-4 h-4" />
          Thêm sinh viên
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: TEXT_DIM }} />
          <input
            type="text" placeholder="Tìm theo tên, mã SV, email..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
            style={{ background: CARD_BG, border: `1px solid ${BORDER}`, color: "#fff" }}
          />
        </div>
        <select
          value={filterFaculty} onChange={(e) => setFilterFaculty(e.target.value)}
          className="px-3 py-2.5 rounded-xl text-sm outline-none"
          style={{ background: CARD_BG, border: `1px solid ${BORDER}`, color: TEXT_DIM, colorScheme: "dark" }}
        >
          <option value="all">Tất cả khoa</option>
          {uniqueFaculties.map((f) => <option key={f} value={f} style={{ background: "#1a1a2e" }}>{f}</option>)}
        </select>
        <div className="flex gap-2">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className="px-3 py-2 rounded-lg text-xs transition-all whitespace-nowrap"
              style={{
                background: filterStatus === s ? "rgba(218,37,29,0.15)" : CARD_BG,
                border: filterStatus === s ? "1px solid rgba(218,37,29,0.4)" : `1px solid ${BORDER}`,
                color: filterStatus === s ? "#DA251D" : TEXT_DIM,
                fontWeight: filterStatus === s ? 600 : 400,
              }}
            >
              {s === "all" ? "Tất cả" : s === "active" ? "Đang hoạt động" : "Không hoạt động"}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Tổng sinh viên", value: students.length, color: "#DA251D" },
          { label: "Đang hoạt động", value: students.filter((s) => s.status === "active").length, color: "#4ade80" },
          { label: "Không hoạt động", value: students.filter((s) => s.status === "inactive").length, color: "#f87171" },
          { label: "Điểm TB", value: students.filter((s) => s.avgScore > 0).length > 0
            ? `${(students.filter((s) => s.avgScore > 0).reduce((a, s) => a + s.avgScore, 0) / students.filter((s) => s.avgScore > 0).length).toFixed(1)}`
            : "—", color: "#f59e0b" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl px-4 py-3" style={{ background: CARD_BG, border: `1px solid ${BORDER}` }}>
            <p className="text-xl" style={{ color, fontWeight: 700 }}>{value}</p>
            <p className="text-xs mt-0.5" style={{ color: TEXT_DIM }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: CARD_BG, border: `1px solid ${BORDER}` }}>
        <div className="px-5 py-3.5 flex items-center justify-between" style={{ borderBottom: `1px solid ${BORDER}` }}>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
            Hiển thị <span className="text-white">{filtered.length}</span> / {students.length} sinh viên
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {[
                  { label: "STT", field: null },
                  { label: "Họ và tên", field: "name" as keyof Student },
                  { label: "Mã SV", field: "studentId" as keyof Student },
                  { label: "Email", field: "email" as keyof Student },
                  { label: "Khoa", field: "faculty" as keyof Student },
                  { label: "Lớp", field: "class" as keyof Student },
                  { label: "Bài thi", field: "examsCompleted" as keyof Student },
                  { label: "Điểm TB", field: "avgScore" as keyof Student },
                  { label: "Trạng thái", field: "status" as keyof Student },
                  { label: "Thao tác", field: null },
                ].map(({ label, field }) => (
                  <th key={label} className="text-left px-4 py-3 text-xs" style={{ color: TEXT_DIM, fontWeight: 500 }}>
                    {field ? (
                      <button onClick={() => toggleSort(field)} className="flex items-center gap-1 hover:text-white transition-colors">
                        {label} <SortIcon field={field} />
                      </button>
                    ) : label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="text-center py-12" style={{ color: TEXT_DIM }}>Không tìm thấy sinh viên nào</td></tr>
              )}
              {filtered.map((student, i) => {
                const isActive = student.status === "active";
                return (
                  <tr key={student.id} className="transition-colors hover:bg-white/[0.02]"
                    style={{ borderBottom: i < filtered.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                    <td className="px-4 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{i + 1}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: isActive ? "rgba(218,37,29,0.15)" : "rgba(107,114,128,0.15)" }}>
                          <User className="w-3.5 h-3.5" style={{ color: isActive ? "#DA251D" : "#6b7280" }} />
                        </div>
                        <span className="text-white text-xs" style={{ fontWeight: 500 }}>{student.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded text-xs" style={{ background: "rgba(59,130,246,0.12)", color: "#60a5fa", fontFamily: "monospace" }}>
                        {student.studentId}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{student.email}</td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{student.faculty}</td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{student.class}</td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{student.examsCompleted} bài</td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: student.avgScore >= 8 ? "#4ade80" : student.avgScore >= 6 ? "#f59e0b" : student.avgScore > 0 ? "#f87171" : TEXT_DIM }}>
                      {student.avgScore > 0 ? `${student.avgScore}/10` : "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-1 rounded-full text-xs"
                        style={{
                          background: isActive ? "rgba(34,197,94,0.12)" : "rgba(107,114,128,0.15)",
                          color: isActive ? "#4ade80" : "#9ca3af",
                        }}>
                        {isActive ? "Hoạt động" : "Khóa"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(student)} className="p-1.5 rounded-lg transition-colors" style={{ color: "#60a5fa" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.12)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          title="Chỉnh sửa">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => setDeleteConfirm(student.id)} className="p-1.5 rounded-lg transition-colors" style={{ color: "#f87171" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(248,113,113,0.12)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          title="Xóa">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── ADD/EDIT MODAL ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl" style={{ background: "#1a1a2e", border: `1px solid ${BORDER}` }}>
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${BORDER}` }}>
              <h3 style={{ color: "#fff", fontWeight: 600 }}>{editingId ? "Chỉnh sửa sinh viên" : "Thêm sinh viên mới"}</h3>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg transition-colors" style={{ color: TEXT_DIM }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = TEXT_DIM)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4 max-h-[65vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Họ và tên *" error={formErrors.name}>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: TEXT_DIM }} />
                    <input type="text" placeholder="Nguyễn Văn A" value={formData.name}
                      onChange={(e) => setField("name", e.target.value)}
                      className={`${inputCls} pl-9`} style={inputStyle} />
                  </div>
                </FormField>
                <FormField label="Mã sinh viên *" error={formErrors.studentId}>
                  <div className="relative">
                    <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: TEXT_DIM }} />
                    <input type="text" placeholder="B21DCCN001" value={formData.studentId}
                      onChange={(e) => setField("studentId", e.target.value)}
                      className={`${inputCls} pl-9`} style={inputStyle} />
                  </div>
                </FormField>
              </div>
              <FormField label="Email *" error={formErrors.email}>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: TEXT_DIM }} />
                  <input type="email" placeholder="example@ptit.edu.vn" value={formData.email}
                    onChange={(e) => setField("email", e.target.value)}
                    className={`${inputCls} pl-9`} style={inputStyle} />
                </div>
              </FormField>
              <FormField label="Khoa *" error={formErrors.faculty}>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: TEXT_DIM }} />
                  <select value={formData.faculty} onChange={(e) => setField("faculty", e.target.value)}
                    className={`${inputCls} pl-9`} style={{ ...inputStyle, cursor: "pointer", colorScheme: "dark" }}>
                    <option value="" style={{ background: "#1a1a2e" }}>Chọn khoa...</option>
                    {faculties.map((f) => <option key={f} value={f} style={{ background: "#1a1a2e" }}>{f}</option>)}
                  </select>
                </div>
              </FormField>
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Lớp *" error={formErrors.class}>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: TEXT_DIM }} />
                    <input type="text" placeholder="D21CQCN01-B" value={formData.class}
                      onChange={(e) => setField("class", e.target.value)}
                      className={`${inputCls} pl-9`} style={inputStyle} />
                  </div>
                </FormField>
                <FormField label="Trạng thái">
                  <select value={formData.status} onChange={(e) => setField("status", e.target.value as UserStatus)}
                    className={inputCls} style={{ ...inputStyle, cursor: "pointer", colorScheme: "dark" }}>
                    <option value="active" style={{ background: "#1a1a2e" }}>Đang hoạt động</option>
                    <option value="inactive" style={{ background: "#1a1a2e" }}>Khóa tài khoản</option>
                  </select>
                </FormField>
              </div>
            </div>
            <div className="px-6 py-4 flex gap-3 justify-end" style={{ borderTop: `1px solid ${BORDER}` }}>
              <button onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm transition-all"
                style={{ background: "rgba(255,255,255,0.05)", color: TEXT_DIM, border: `1px solid ${BORDER}`, fontWeight: 500 }}>
                Hủy
              </button>
              <button onClick={handleSave} className="px-5 py-2.5 rounded-xl text-white text-sm transition-all active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg,#DA251D,#b51d16)", fontWeight: 600, boxShadow: "0 4px 14px rgba(218,37,29,0.3)" }}>
                {editingId ? "Lưu thay đổi" : "Thêm sinh viên"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRM ── */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative w-full max-w-sm rounded-2xl p-6 shadow-2xl" style={{ background: "#1a1a2e", border: "1px solid rgba(248,113,113,0.3)" }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(248,113,113,0.12)" }}>
              <Trash2 className="w-5 h-5" style={{ color: "#f87171" }} />
            </div>
            <h3 className="text-white text-center mb-2" style={{ fontWeight: 600 }}>Xác nhận xóa</h3>
            <p className="text-sm text-center mb-6" style={{ color: TEXT_DIM }}>
              Bạn có chắc chắn muốn xóa sinh viên <span className="text-white" style={{ fontWeight: 500 }}>"{students.find((s) => s.id === deleteConfirm)?.name}"</span>? Hành động này không thể hoàn tác.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm"
                style={{ background: "rgba(255,255,255,0.05)", color: TEXT_DIM, border: `1px solid ${BORDER}` }}>
                Hủy
              </button>
              <button onClick={() => handleDelete(deleteConfirm!)} className="flex-1 py-2.5 rounded-xl text-white text-sm"
                style={{ background: "#b91c1c", fontWeight: 600 }}>
                Xóa tài khoản
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
