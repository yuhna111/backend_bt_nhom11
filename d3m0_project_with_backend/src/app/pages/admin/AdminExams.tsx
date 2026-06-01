import { useState } from "react";
import { useNavigate } from "react-router";
import { mockExams, Exam, ExamStatus } from "../../data/mockData";
import {
  Plus, Search, Edit2, Trash2, X, ChevronUp, ChevronDown, Clock, BookOpen,
} from "lucide-react";

const CARD_BG = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const TEXT_DIM = "rgba(255,255,255,0.45)";

const statusConfig: Record<ExamStatus, { bg: string; text: string; label: string }> = {
  active: { bg: "rgba(34,197,94,0.12)", text: "#4ade80", label: "Đang thi" },
  upcoming: { bg: "rgba(250,204,21,0.12)", text: "#fbbf24", label: "Sắp diễn ra" },
  ended: { bg: "rgba(107,114,128,0.15)", text: "#9ca3af", label: "Đã kết thúc" },
};

type FormData = Omit<Exam, "id" | "participants" | "avgScore" | "completionRate">;

const emptyForm: FormData = {
  name: "",
  subject: "",
  description: "",
  examType: "midterm",
  accessType: "scheduled",
  duration: 60,
  questionCount: 40,
  startDate: "",
  endDate: "",
  status: "upcoming",
};

function FormField({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div>
      <label className="block text-xs mb-1.5" style={{ color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{label}</label>
      {children}
      {error && <p className="mt-1 text-xs" style={{ color: "#f87171" }}>⚠ {error}</p>}
    </div>
  );
}

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-all";
const inputStyle = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#fff",
};

export function AdminExams() {
  const navigate = useNavigate();
  const [exams, setExams] = useState<Exam[]>(mockExams);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<ExamStatus | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [sortField, setSortField] = useState<keyof Exam>("startDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const setField = <K extends keyof FormData>(k: K, v: FormData[K]) =>
    setFormData((p) => ({ ...p, [k]: v }));

  const filtered = exams
    .filter((e) => {
      const q = search.toLowerCase();
      const matchQ = !q || e.name.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q);
      const matchS = filterStatus === "all" || e.status === filterStatus;
      return matchQ && matchS;
    })
    .sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (av === undefined || bv === undefined) return 0;
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const openAdd = () => {
    navigate("/admin/exams/create");
  };

  const openEdit = (exam: Exam) => {
    navigate(`/admin/exams/${exam.id}/edit`);
  };

  const validate = (): boolean => {
    const errs: typeof formErrors = {};
    if (!formData.name.trim()) errs.name = "Vui lòng nhập tên kỳ thi";
    if (!formData.subject.trim()) errs.subject = "Vui lòng nhập môn học";
    if (!formData.startDate) errs.startDate = "Vui lòng chọn ngày thi";
    if (!formData.endDate) errs.endDate = "Vui lòng chọn ngày kết thúc";
    if (formData.duration < 10) errs.duration = "Thời gian tối thiểu 10 phút";
    if (formData.questionCount < 5) errs.questionCount = "Tối thiểu 5 câu hỏi";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editingId) {
      setExams((prev) => prev.map((e) => e.id === editingId ? { ...e, ...formData } : e));
    } else {
      const newExam: Exam = {
        ...formData, id: Date.now().toString(),
        participants: 0, avgScore: 0, completionRate: 0,
      };
      setExams((prev) => [newExam, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
    setDeleteConfirm(null);
  };

  const toggleSort = (field: keyof Exam) => {
    if (sortField === field) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
  };

  const SortIcon = ({ field }: { field: keyof Exam }) => (
    sortField === field
      ? (sortDir === "asc" ? <ChevronUp className="w-3 h-3 inline" /> : <ChevronDown className="w-3 h-3 inline" />)
      : <ChevronUp className="w-3 h-3 inline opacity-20" />
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-white mb-1" style={{ fontSize: "1.4rem", fontWeight: 700 }}>Quản lý kỳ thi</h1>
          <p className="text-sm" style={{ color: TEXT_DIM }}>Thêm, chỉnh sửa và xóa các kỳ thi trong hệ thống</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm transition-all active:scale-[0.98] flex-shrink-0"
          style={{ background: "linear-gradient(135deg,#DA251D,#b51d16)", boxShadow: "0 4px 14px rgba(218,37,29,0.3)", fontWeight: 600 }}
        >
          <Plus className="w-4 h-4" />
          Thêm kỳ thi
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: TEXT_DIM }} />
          <input
            type="text" placeholder="Tìm theo tên kỳ thi, môn học..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
            style={{ background: CARD_BG, border: `1px solid ${BORDER}`, color: "#fff" }}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["all", "active", "upcoming", "ended"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className="px-3 py-2 rounded-lg text-xs transition-all"
              style={{
                background: filterStatus === s ? "rgba(218,37,29,0.15)" : CARD_BG,
                border: filterStatus === s ? "1px solid rgba(218,37,29,0.4)" : `1px solid ${BORDER}`,
                color: filterStatus === s ? "#DA251D" : TEXT_DIM,
                fontWeight: filterStatus === s ? 600 : 400,
              }}
            >
              {s === "all" ? "Tất cả" : statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Tổng kỳ thi", value: exams.length, color: "#DA251D" },
          { label: "Đang thi", value: exams.filter((e) => e.status === "active").length, color: "#4ade80" },
          { label: "Sắp diễn ra", value: exams.filter((e) => e.status === "upcoming").length, color: "#fbbf24" },
          { label: "Đã kết thúc", value: exams.filter((e) => e.status === "ended").length, color: "#9ca3af" },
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
            Hiển thị <span className="text-white">{filtered.length}</span> / {exams.length} kỳ thi
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[820px]">
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {[
                  { label: "STT", field: null },
                  { label: "Tên kỳ thi", field: "name" as keyof Exam },
                  { label: "Môn học", field: "subject" as keyof Exam },
                  { label: "Thời gian", field: "duration" as keyof Exam },
                  { label: "Số câu", field: "questionCount" as keyof Exam },
                  { label: "Ngày thi", field: "startDate" as keyof Exam },
                  { label: "Tham gia", field: "participants" as keyof Exam },
                  { label: "Trạng thái", field: "status" as keyof Exam },
                  { label: "Thao tác", field: null },
                ].map(({ label, field }) => (
                  <th key={label} className="text-left px-5 py-3 text-xs" style={{ color: TEXT_DIM, fontWeight: 500 }}>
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
                <tr><td colSpan={9} className="text-center py-12" style={{ color: TEXT_DIM }}>Không tìm thấy kỳ thi nào</td></tr>
              )}
              {filtered.map((exam, i) => {
                const sc = statusConfig[exam.status];
                return (
                  <tr key={exam.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: i < filtered.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                    <td className="px-5 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{i + 1}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#DA251D" }} />
                        <span className="text-white text-xs" style={{ fontWeight: 500 }}>{exam.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{exam.subject}</td>
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-1 text-xs" style={{ color: TEXT_DIM }}>
                        <Clock className="w-3 h-3" />{exam.duration} phút
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{exam.questionCount} câu</td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{exam.startDate}</td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: exam.participants > 0 ? "#fff" : TEXT_DIM }}>
                      {exam.participants > 0 ? `${exam.participants} SV` : "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-1 rounded-full text-xs whitespace-nowrap" style={{ background: sc.bg, color: sc.text }}>{sc.label}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(exam)} className="p-1.5 rounded-lg transition-colors" style={{ color: "#60a5fa" }}
                          title="Chỉnh sửa"
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.12)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => setDeleteConfirm(exam.id)} className="p-1.5 rounded-lg transition-colors" style={{ color: "#f87171" }}
                          title="Xóa"
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(248,113,113,0.12)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                        >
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
              <h3 style={{ color: "#fff", fontWeight: 600 }}>{editingId ? "Chỉnh sửa kỳ thi" : "Thêm kỳ thi mới"}</h3>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg transition-colors" style={{ color: TEXT_DIM }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = TEXT_DIM)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
              <FormField label="Tên kỳ thi *" error={formErrors.name}>
                <input type="text" placeholder="VD: Kiểm tra giữa kỳ - Lập trình Web" value={formData.name}
                  onChange={(e) => setField("name", e.target.value)}
                  className={inputCls} style={inputStyle}
                />
              </FormField>
              <FormField label="Môn học *" error={formErrors.subject}>
                <input type="text" placeholder="VD: Lập trình Web" value={formData.subject}
                  onChange={(e) => setField("subject", e.target.value)}
                  className={inputCls} style={inputStyle}
                />
              </FormField>
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Thời gian (phút) *" error={formErrors.duration}>
                  <input type="number" min={10} value={formData.duration}
                    onChange={(e) => setField("duration", Number(e.target.value))}
                    className={inputCls} style={inputStyle}
                  />
                </FormField>
                <FormField label="Số câu hỏi *" error={formErrors.questionCount}>
                  <input type="number" min={5} value={formData.questionCount}
                    onChange={(e) => setField("questionCount", Number(e.target.value))}
                    className={inputCls} style={inputStyle}
                  />
                </FormField>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Ngày thi *" error={formErrors.startDate}>
                  <input type="date" value={formData.startDate}
                    onChange={(e) => setField("startDate", e.target.value)}
                    className={inputCls} style={{ ...inputStyle, colorScheme: "dark" }}
                  />
                </FormField>
                <FormField label="Ngày kết thúc *" error={formErrors.endDate}>
                  <input type="date" value={formData.endDate}
                    onChange={(e) => setField("endDate", e.target.value)}
                    className={inputCls} style={{ ...inputStyle, colorScheme: "dark" }}
                  />
                </FormField>
              </div>
              <FormField label="Trạng thái">
                <select value={formData.status} onChange={(e) => setField("status", e.target.value as ExamStatus)}
                  className={inputCls} style={{ ...inputStyle, cursor: "pointer" }}>
                  <option value="upcoming" style={{ background: "#1a1a2e" }}>Sắp diễn ra</option>
                  <option value="active" style={{ background: "#1a1a2e" }}>Đang thi</option>
                  <option value="ended" style={{ background: "#1a1a2e" }}>Đã kết thúc</option>
                </select>
              </FormField>
            </div>
            <div className="px-6 py-4 flex gap-3 justify-end" style={{ borderTop: `1px solid ${BORDER}` }}>
              <button onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm transition-all"
                style={{ background: "rgba(255,255,255,0.05)", color: TEXT_DIM, border: `1px solid ${BORDER}`, fontWeight: 500 }}>
                Hủy
              </button>
              <button onClick={handleSave} className="px-5 py-2.5 rounded-xl text-white text-sm transition-all active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg,#DA251D,#b51d16)", fontWeight: 600, boxShadow: "0 4px 14px rgba(218,37,29,0.3)" }}>
                {editingId ? "Lưu thay đổi" : "Thêm kỳ thi"}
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
              Bạn có chắc chắn muốn xóa kỳ thi <span className="text-white" style={{ fontWeight: 500 }}>"{exams.find((e) => e.id === deleteConfirm)?.name}"</span>? Hành động này không thể hoàn tác.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm transition-all"
                style={{ background: "rgba(255,255,255,0.05)", color: TEXT_DIM, border: `1px solid ${BORDER}` }}>
                Hủy
              </button>
              <button onClick={() => handleDelete(deleteConfirm!)} className="flex-1 py-2.5 rounded-xl text-white text-sm transition-all"
                style={{ background: "#b91c1c", fontWeight: 600 }}>
                Xóa kỳ thi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}