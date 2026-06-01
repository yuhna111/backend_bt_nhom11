import { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import * as XLSX from "xlsx";
import {
  ArrowLeft, Save, Plus, Trash2, ChevronDown, ChevronUp,
  Upload, CheckCircle2, Info, FileSpreadsheet, GripVertical, Edit2, X,
} from "lucide-react";
import { mockExams, mockExamQuestions, ExamQuestion, ExamType, AccessType, ExamStatus } from "../../data/mockData";

const DARK_BG = "#0f0f1a";
const CARD = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const DIM = "rgba(255,255,255,0.45)";
const inputS = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff" } as const;
const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-all";

type Tab = "info" | "questions";

interface QuestionEdit {
  id: string;
  text: string;
  options: [string, string, string, string];
  correctAnswer: 0 | 1 | 2 | 3;
  explanation: string;
}

const emptyQuestion = (): QuestionEdit => ({
  id: Date.now().toString(),
  text: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
  explanation: "",
});

const Fl = ({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) => (
  <div>
    <label className="block text-xs mb-1.5" style={{ color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{label}</label>
    {children}
    {error && <p className="mt-1 text-xs" style={{ color: "#f87171" }}>⚠ {error}</p>}
  </div>
);

export function AdminExamEditor() {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();
  const isEdit = !!examId;
  const baseExam = isEdit ? mockExams.find((e) => e.id === examId) : null;
  const baseQuestions = (isEdit && examId ? (mockExamQuestions[examId] ?? []) : []).map((q) => ({ ...q, options: [...q.options] as [string, string, string, string], explanation: q.explanation ?? "" }));

  const [tab, setTab] = useState<Tab>("info");
  const [saved, setSaved] = useState(false);
  const [questions, setQuestions] = useState<QuestionEdit[]>(baseQuestions);
  const [editingQId, setEditingQId] = useState<string | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [newQ, setNewQ] = useState<QuestionEdit>(emptyQuestion());
  const [importPreview, setImportPreview] = useState<ExamQuestion[] | null>(null);
  const [importError, setImportError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const [qErrors, setQErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: baseExam?.name ?? "",
    subject: baseExam?.subject ?? "",
    description: baseExam?.description ?? "",
    examType: (baseExam?.examType ?? "midterm") as ExamType,
    accessType: (baseExam?.accessType ?? "scheduled") as AccessType,
    duration: baseExam?.duration ?? 60,
    questionCount: baseExam?.questionCount ?? 40,
    startDate: baseExam?.startDate ?? "",
    endDate: baseExam?.endDate ?? "",
    status: (baseExam?.status ?? "upcoming") as ExamStatus,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const setF = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập tên kỳ thi";
    if (!form.subject.trim()) e.subject = "Vui lòng nhập môn học";
    if (!form.startDate) e.startDate = "Vui lòng chọn ngày bắt đầu";
    if (form.duration < 10) e.duration = "Tối thiểu 10 phút";
    setFormErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) { setTab("info"); return; }
    setSaved(true);
    setTimeout(() => { setSaved(false); navigate("/admin/exams"); }, 1500);
  };

  // Question management
  const startEditQ = (q: QuestionEdit) => { setEditingQId(q.id); };
  const cancelEditQ = () => setEditingQId(null);
  const saveEditQ = (updated: QuestionEdit) => {
    const e: Record<string, string> = {};
    if (!updated.text.trim()) e[updated.id] = "Vui lòng nhập nội dung câu hỏi";
    if (updated.options.some((o) => !o.trim())) e[updated.id + "_opts"] = "Tất cả đáp án phải có nội dung";
    if (Object.keys(e).length > 0) { setQErrors((p) => ({ ...p, ...e })); return; }
    setQErrors((p) => { const n = { ...p }; delete n[updated.id]; delete n[updated.id + "_opts"]; return n; });
    setQuestions((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
    setEditingQId(null);
  };
  const deleteQ = (id: string) => setQuestions((prev) => prev.filter((q) => q.id !== id));
  const saveNewQ = () => {
    const e: Record<string, string> = {};
    if (!newQ.text.trim()) e.newQ = "Vui lòng nhập nội dung câu hỏi";
    if (newQ.options.some((o) => !o.trim())) e.newQ_opts = "Tất cả đáp án phải có nội dung";
    if (Object.keys(e).length > 0) { setQErrors((p) => ({ ...p, ...e })); return; }
    setQErrors((p) => { const n = { ...p }; delete n.newQ; delete n.newQ_opts; return n; });
    setQuestions((prev) => [...prev, { ...newQ, id: Date.now().toString() }]);
    setNewQ(emptyQuestion());
    setAddingNew(false);
  };

  // Excel import
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const wb = XLSX.read(ev.target?.result as ArrayBuffer, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1 }) as unknown[][];
        const parsed: ExamQuestion[] = rows.slice(1).filter((r: unknown[]) => r[0]).map((r: unknown[], i) => ({
          id: `imported_${i}`,
          text: String(r[0] ?? ""),
          options: [String(r[1] ?? ""), String(r[2] ?? ""), String(r[3] ?? ""), String(r[4] ?? "")] as [string, string, string, string],
          correctAnswer: (Number(r[5] ?? 1) - 1) as 0 | 1 | 2 | 3,
          explanation: r[6] ? String(r[6]) : undefined,
        }));
        if (parsed.length === 0) { setImportError("File không có dữ liệu hợp lệ"); return; }
        setImportPreview(parsed);
      } catch {
        setImportError("Không thể đọc file. Vui lòng kiểm tra định dạng.");
      }
    };
    reader.readAsArrayBuffer(file);
    if (fileRef.current) fileRef.current.value = "";
  };

  const confirmImport = () => {
    if (!importPreview) return;
    const converted: QuestionEdit[] = importPreview.map((q) => ({ ...q, options: [...q.options] as [string, string, string, string], explanation: q.explanation ?? "" }));
    setQuestions((prev) => [...prev, ...converted]);
    setImportPreview(null);
  };

  const QForm = ({ q, onSave, onCancel, isNew }: { q: QuestionEdit; onSave: (q: QuestionEdit) => void; onCancel: () => void; isNew?: boolean }) => {
    const [local, setLocal] = useState(q);
    const setOpt = (i: number, v: string) => setLocal((p) => { const opts = [...p.options] as [string, string, string, string]; opts[i] = v; return { ...p, options: opts }; });
    const key = isNew ? "newQ" : q.id;
    return (
      <div className="space-y-3 mt-3">
        <div>
          <label className="text-xs mb-1 block" style={{ color: DIM, fontWeight: 500 }}>Nội dung câu hỏi *</label>
          <textarea value={local.text} onChange={(e) => setLocal((p) => ({ ...p, text: e.target.value }))} rows={3} placeholder="Nhập nội dung câu hỏi..."
            className={`${inputCls} resize-none`} style={inputS} />
          {qErrors[key] && <p className="text-xs mt-1" style={{ color: "#f87171" }}>⚠ {qErrors[key]}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {(["A", "B", "C", "D"] as const).map((letter, i) => (
            <div key={i}>
              <label className="text-xs mb-1 block" style={{ color: DIM }}>
                Đáp án {letter} {local.correctAnswer === i && <span style={{ color: "#4ade80" }}>✓ Đúng</span>}
              </label>
              <div className="flex gap-2">
                <input value={local.options[i]} onChange={(e) => setOpt(i, e.target.value)} placeholder={`Đáp án ${letter}...`}
                  className={`${inputCls} flex-1`} style={inputS} />
                <button type="button" onClick={() => setLocal((p) => ({ ...p, correctAnswer: i as 0 | 1 | 2 | 3 }))}
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{ background: local.correctAnswer === i ? "rgba(74,222,128,0.15)" : "rgba(255,255,255,0.05)", border: `1px solid ${local.correctAnswer === i ? "rgba(74,222,128,0.4)" : BORDER}` }}
                  title="Chọn làm đáp án đúng">
                  <CheckCircle2 className="w-4 h-4" style={{ color: local.correctAnswer === i ? "#4ade80" : DIM }} />
                </button>
              </div>
            </div>
          ))}
        </div>
        {qErrors[key + "_opts"] && <p className="text-xs" style={{ color: "#f87171" }}>⚠ {qErrors[key + "_opts"]}</p>}
        <div>
          <label className="text-xs mb-1 block" style={{ color: DIM }}>Giải thích (không bắt buộc)</label>
          <input value={local.explanation} onChange={(e) => setLocal((p) => ({ ...p, explanation: e.target.value }))} placeholder="Giải thích đáp án..."
            className={inputCls} style={inputS} />
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={onCancel} className="px-4 py-1.5 rounded-lg text-xs" style={{ background: "rgba(255,255,255,0.05)", color: DIM, border: `1px solid ${BORDER}` }}>Hủy</button>
          <button onClick={() => onSave(local)} className="px-4 py-1.5 rounded-lg text-xs text-white" style={{ background: "linear-gradient(135deg,#DA251D,#b51d16)", fontWeight: 600 }}>Lưu câu hỏi</button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/admin/exams")} className="p-2 rounded-xl transition-colors" style={{ background: CARD, color: DIM }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = DIM; }}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-white" style={{ fontWeight: 700, fontSize: "1.25rem" }}>{isEdit ? "Chỉnh sửa kỳ thi" : "Tạo kỳ thi mới"}</h1>
            <p className="text-xs" style={{ color: DIM }}>{isEdit ? baseExam?.name : "Điền thông tin và thêm câu hỏi"}</p>
          </div>
        </div>
        <button onClick={handleSave} disabled={saved}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm transition-all"
          style={{ background: saved ? "rgba(74,222,128,0.3)" : "linear-gradient(135deg,#DA251D,#b51d16)", fontWeight: 600, boxShadow: "0 4px 14px rgba(218,37,29,0.3)" }}>
          {saved ? <><CheckCircle2 className="w-4 h-4" />Đã lưu!</> : <><Save className="w-4 h-4" />Lưu kỳ thi</>}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl p-1" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
        {[{ id: "info" as Tab, label: "Thông tin cơ bản" }, { id: "questions" as Tab, label: `Câu hỏi (${questions.length})` }].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className="flex-1 py-2 rounded-lg text-sm transition-all"
            style={{ background: tab === t.id ? "#DA251D" : "transparent", color: tab === t.id ? "#fff" : DIM, fontWeight: tab === t.id ? 600 : 400 }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ─── TAB 1: Info ─── */}
      {tab === "info" && (
        <div className="rounded-2xl p-5 space-y-4" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Fl label="Tên kỳ thi *" error={formErrors.name}>
                <input value={form.name} onChange={(e) => setF("name", e.target.value)} placeholder="VD: Kiểm tra giữa kỳ - Lập trình Web"
                  className={inputCls} style={inputS} />
              </Fl>
            </div>
            <Fl label="Môn học *" error={formErrors.subject}>
              <input value={form.subject} onChange={(e) => setF("subject", e.target.value)} placeholder="VD: Lập trình Web"
                className={inputCls} style={inputS} />
            </Fl>
            <Fl label="Loại kỳ thi">
              <select value={form.examType} onChange={(e) => setF("examType", e.target.value)} className={inputCls} style={{ ...inputS, colorScheme: "dark", cursor: "pointer" }}>
                <option value="practice" style={{ background: "#1a1a2e" }}>Luyện tập (Practice)</option>
                <option value="midterm" style={{ background: "#1a1a2e" }}>Giữa kỳ (Midterm)</option>
                <option value="final" style={{ background: "#1a1a2e" }}>Cuối kỳ (Final)</option>
              </select>
            </Fl>
            <Fl label="Loại truy cập">
              <select value={form.accessType} onChange={(e) => setF("accessType", e.target.value)} className={inputCls} style={{ ...inputS, colorScheme: "dark", cursor: "pointer" }}>
                <option value="free" style={{ background: "#1a1a2e" }}>Tự do (không giới hạn thời gian)</option>
                <option value="scheduled" style={{ background: "#1a1a2e" }}>Theo lịch (có thời gian cụ thể)</option>
              </select>
            </Fl>
            <Fl label="Thời gian làm bài (phút) *" error={formErrors.duration}>
              <input type="number" min={10} value={form.duration} onChange={(e) => setF("duration", Number(e.target.value))}
                className={inputCls} style={inputS} />
            </Fl>
            <Fl label="Số câu hỏi">
              <input type="number" min={5} value={form.questionCount} onChange={(e) => setF("questionCount", Number(e.target.value))}
                className={inputCls} style={inputS} />
            </Fl>
            <Fl label="Ngày bắt đầu *" error={formErrors.startDate}>
              <input type="date" value={form.startDate} onChange={(e) => setF("startDate", e.target.value)}
                className={inputCls} style={{ ...inputS, colorScheme: "dark" }} />
            </Fl>
            <Fl label="Ngày kết thúc">
              <input type="date" value={form.endDate} onChange={(e) => setF("endDate", e.target.value)}
                className={inputCls} style={{ ...inputS, colorScheme: "dark" }} />
            </Fl>
            <Fl label="Trạng thái">
              <select value={form.status} onChange={(e) => setF("status", e.target.value)} className={inputCls} style={{ ...inputS, colorScheme: "dark", cursor: "pointer" }}>
                <option value="upcoming" style={{ background: "#1a1a2e" }}>Sắp diễn ra</option>
                <option value="active" style={{ background: "#1a1a2e" }}>Đang thi</option>
                <option value="ended" style={{ background: "#1a1a2e" }}>Đã kết thúc</option>
              </select>
            </Fl>
            <div className="md:col-span-2">
              <Fl label="Mô tả kỳ thi">
                <textarea value={form.description} onChange={(e) => setF("description", e.target.value)} rows={3} placeholder="Mô tả nội dung, phạm vi kiến thức của kỳ thi..."
                  className={`${inputCls} resize-none`} style={inputS} />
              </Fl>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: Questions ─── */}
      {tab === "questions" && (
        <div className="space-y-4">
          {/* Actions row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => setAddingNew(true)} disabled={addingNew}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm"
              style={{ background: "linear-gradient(135deg,#DA251D,#b51d16)", fontWeight: 600, boxShadow: "0 4px 14px rgba(218,37,29,0.25)" }}>
              <Plus className="w-4 h-4" />Thêm câu hỏi
            </button>
            <button onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
              style={{ background: CARD, border: `1px solid ${BORDER}`, color: "#60a5fa", fontWeight: 500 }}>
              <FileSpreadsheet className="w-4 h-4" />Nhập từ Excel
            </button>
            <input ref={fileRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={handleFileChange} />
            {/* Format hint */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl ml-auto" style={{ background: "rgba(96,165,250,0.08)", border: "1px solid rgba(96,165,250,0.2)" }}>
              <Info className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#60a5fa" }} />
              <span className="text-xs" style={{ color: "#60a5fa" }}>Format Excel: Câu hỏi | Đ.án A | B | C | D | Đ.án đúng (1-4) | Giải thích</span>
            </div>
          </div>

          {/* Import error */}
          {importError && (
            <div className="px-4 py-3 rounded-xl flex items-center gap-2" style={{ background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)" }}>
              <span className="text-xs" style={{ color: "#f87171" }}>⚠ {importError}</span>
              <button onClick={() => setImportError("")} className="ml-auto"><X className="w-3.5 h-3.5" style={{ color: "#f87171" }} /></button>
            </div>
          )}

          {/* Import preview */}
          {importPreview && (
            <div className="rounded-2xl p-4 space-y-3" style={{ background: "rgba(96,165,250,0.06)", border: "1px solid rgba(96,165,250,0.2)" }}>
              <div className="flex items-center justify-between">
                <p className="text-sm" style={{ color: "#60a5fa", fontWeight: 600 }}>
                  <Upload className="w-4 h-4 inline mr-2" />Preview: {importPreview.length} câu hỏi từ file Excel
                </p>
                <div className="flex gap-2">
                  <button onClick={() => setImportPreview(null)} className="px-3 py-1.5 rounded-lg text-xs" style={{ color: DIM, border: `1px solid ${BORDER}` }}>Hủy</button>
                  <button onClick={confirmImport} className="px-3 py-1.5 rounded-lg text-xs text-white" style={{ background: "#2563eb", fontWeight: 600 }}>
                    Thêm {importPreview.length} câu hỏi
                  </button>
                </div>
              </div>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {importPreview.slice(0, 5).map((q, i) => (
                  <div key={i} className="text-xs px-3 py-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.7)" }}>
                    <span style={{ color: "#60a5fa" }}>Câu {i + 1}: </span>{q.text.slice(0, 80)}{q.text.length > 80 ? "..." : ""}
                  </div>
                ))}
                {importPreview.length > 5 && <p className="text-xs text-center" style={{ color: DIM }}>...và {importPreview.length - 5} câu hỏi khác</p>}
              </div>
            </div>
          )}

          {/* Add new question form */}
          {addingNew && (
            <div className="rounded-2xl p-4" style={{ background: "rgba(218,37,29,0.06)", border: "1px solid rgba(218,37,29,0.2)" }}>
              <p className="text-sm mb-2" style={{ color: "#DA251D", fontWeight: 600 }}>+ Câu hỏi mới</p>
              <QForm q={newQ} onSave={saveNewQ} onCancel={() => { setAddingNew(false); setNewQ(emptyQuestion()); }} isNew />
            </div>
          )}

          {/* Questions list */}
          {questions.length === 0 && !addingNew && (
            <div className="text-center py-12 rounded-2xl" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
              <p style={{ color: DIM }}>Chưa có câu hỏi nào</p>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.2)" }}>Thêm câu hỏi thủ công hoặc nhập từ file Excel</p>
            </div>
          )}

          <div className="space-y-2">
            {questions.map((q, idx) => (
              <div key={q.id} className="rounded-2xl overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
                <div className="flex items-start gap-3 px-4 py-3">
                  <GripVertical className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: "rgba(255,255,255,0.2)" }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2">
                      <span className="text-xs px-2 py-0.5 rounded flex-shrink-0" style={{ background: "rgba(218,37,29,0.12)", color: "#DA251D", fontWeight: 600 }}>
                        Câu {idx + 1}
                      </span>
                      <p className="text-sm flex-1 text-white">{q.text || <span style={{ color: DIM }}>Chưa có nội dung</span>}</p>
                    </div>
                    <p className="text-xs mt-1.5" style={{ color: "#4ade80" }}>
                      ✓ Đáp án đúng: {["A", "B", "C", "D"][q.correctAnswer]}. {q.options[q.correctAnswer]}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button onClick={() => setEditingQId(editingQId === q.id ? null : q.id)}
                      className="p-1.5 rounded-lg transition-colors" style={{ color: "#60a5fa" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.12)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      {editingQId === q.id ? <ChevronUp className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
                    </button>
                    <button onClick={() => deleteQ(q.id)} className="p-1.5 rounded-lg transition-colors" style={{ color: "#f87171" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(248,113,113,0.12)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {editingQId === q.id && (
                  <div className="px-4 pb-4 pt-1" style={{ borderTop: `1px solid ${BORDER}` }}>
                    <QForm q={q} onSave={saveEditQ} onCancel={cancelEditQ} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
