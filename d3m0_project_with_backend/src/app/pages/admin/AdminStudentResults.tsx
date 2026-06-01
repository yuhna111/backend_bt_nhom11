import { useState, useMemo } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { mockStudents, mockExams, mockExamResults, mockExamQuestions } from "../../data/mockData";
import {
  Search, X, ChevronDown, ChevronUp, Download, Printer,
  User, Award, BookOpen, CheckCircle2, XCircle, Clock,
} from "lucide-react";

const CARD = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const DIM = "rgba(255,255,255,0.45)";
const PTIT = "#DA251D";

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 8 ? "#4ade80" : score >= 5 ? "#f59e0b" : "#f87171";
  const bg = score >= 8 ? "rgba(74,222,128,0.12)" : score >= 5 ? "rgba(245,158,11,0.12)" : "rgba(248,113,113,0.12)";
  return (
    <span className="px-2.5 py-1 rounded-full text-sm" style={{ background: bg, color, fontWeight: 700 }}>{score}/10</span>
  );
}

export function AdminStudentResults() {
  const [search, setSearch] = useState("");
  const [expandedStudent, setExpandedStudent] = useState<string | null>(null);
  const [detailExamId, setDetailExamId] = useState<string | null>(null);

  const filteredStudents = useMemo(() => {
    const q = search.toLowerCase();
    return !q
      ? mockStudents
      : mockStudents.filter((s) => s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
  }, [search]);

  const getStudentResults = (studentId: string) =>
    mockExamResults.filter((r) => r.studentId === studentId);

  const getExam = (examId: string) => mockExams.find((e) => e.id === examId);

  // Export PDF for one student
  const exportStudentPDF = (studentId: string) => {
    const student = mockStudents.find((s) => s.id === studentId);
    if (!student) return;
    const results = getStudentResults(studentId);
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(218, 37, 29);
    doc.text("BÁO CÁO KẾT QUẢ THI", 105, 20, { align: "center" });
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    doc.text(`Học viện Công nghệ Bưu chính Viễn thông (PTIT)`, 105, 28, { align: "center" });
    doc.setDrawColor(218, 37, 29);
    doc.setLineWidth(0.5);
    doc.line(20, 33, 190, 33);
    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);
    doc.text("THÔNG TIN SINH VIÊN", 20, 42);
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    const info = [
      ["Họ và tên:", student.name], ["Mã sinh viên:", student.studentId],
      ["Email:", student.email], ["Khoa:", student.faculty], ["Lớp:", student.class],
    ];
    info.forEach(([k, v], i) => {
      doc.setTextColor(100, 100, 100);
      doc.text(k, 25, 50 + i * 7);
      doc.setTextColor(30, 30, 30);
      doc.text(v, 70, 50 + i * 7);
    });
    const avgScore = results.length ? (results.reduce((s, r) => s + r.score, 0) / results.length).toFixed(2) : "—";
    const passed = results.filter((r) => r.score >= 5).length;
    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);
    doc.text("KẾT QUẢ CÁC KỲ THI", 20, 93);
    autoTable(doc, {
      startY: 98,
      head: [["#", "Kỳ thi", "Điểm", "Câu đúng", "Thời gian", "Ngày nộp", "Kết quả"]],
      body: results.map((r, i) => {
        const exam = getExam(r.examId);
        return [
          i + 1, exam?.name ?? "—", r.score,
          `${r.correctAnswers}/${r.totalQuestions}`, `${r.completionTime} phút`,
          new Date(r.submittedAt).toLocaleDateString("vi-VN"),
          r.score >= 5 ? "ĐẠT" : "KHÔNG ĐẠT",
        ];
      }),
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [218, 37, 29], textColor: 255 },
      alternateRowStyles: { fillColor: [248, 248, 250] },
    });
    const finalY = (doc as any).lastAutoTable?.finalY ?? 150;
    doc.setFontSize(10);
    doc.setTextColor(80);
    doc.text(`Tổng kỳ thi: ${results.length}  |  Đạt: ${passed}  |  Không đạt: ${results.length - passed}  |  Điểm TB: ${avgScore}`, 105, finalY + 12, { align: "center" });
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Ngày in: ${new Date().toLocaleDateString("vi-VN")}`, 20, 285);
    doc.text("PTIT Online Exam System", 105, 285, { align: "center" });
    doc.save(`ket_qua_${student.studentId}.pdf`);
  };

  // Print
  const printStudentReport = (studentId: string) => {
    exportStudentPDF(studentId);
  };

  const DetailModal = ({ studentId, examId, onClose }: { studentId: string; examId: string; onClose: () => void }) => {
    const result = mockExamResults.find((r) => r.studentId === studentId && r.examId === examId);
    const exam = getExam(examId);
    const student = mockStudents.find((s) => s.id === studentId);
    const questions = mockExamQuestions[examId] ?? [];
    if (!result) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl overflow-hidden flex flex-col" style={{ background: "#1a1a2e", border: `1px solid ${BORDER}` }}>
          <div className="flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: `1px solid ${BORDER}` }}>
            <div>
              <p className="text-white" style={{ fontWeight: 600 }}>{exam?.name}</p>
              <p className="text-xs mt-0.5" style={{ color: DIM }}>{student?.name} — {student?.studentId}</p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg" style={{ color: DIM }}><X className="w-4 h-4" /></button>
          </div>
          {/* Score summary */}
          <div className="px-5 py-3 flex items-center gap-6 flex-shrink-0" style={{ borderBottom: `1px solid ${BORDER}`, background: "rgba(255,255,255,0.02)" }}>
            <div className="text-center">
              <p className="text-2xl" style={{ fontWeight: 800, color: result.score >= 5 ? "#4ade80" : "#f87171" }}>{result.score}</p>
              <p className="text-xs" style={{ color: DIM }}>Điểm số</p>
            </div>
            <div className="text-center">
              <p className="text-xl text-white" style={{ fontWeight: 700 }}>{result.correctAnswers}/{result.totalQuestions}</p>
              <p className="text-xs" style={{ color: DIM }}>Câu đúng</p>
            </div>
            <div className="text-center">
              <p className="text-xl text-white" style={{ fontWeight: 700 }}>{result.completionTime}p</p>
              <p className="text-xs" style={{ color: DIM }}>Thời gian</p>
            </div>
            <div className="text-center">
              <p className="text-sm" style={{ fontWeight: 600, color: result.score >= 5 ? "#4ade80" : "#f87171" }}>{result.score >= 5 ? "ĐẠT" : "KHÔNG ĐẠT"}</p>
              <p className="text-xs" style={{ color: DIM }}>Kết quả</p>
            </div>
          </div>
          {/* Questions list */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            {questions.length === 0 ? (
              <p className="text-center py-8" style={{ color: DIM }}>Chưa có chi tiết câu hỏi cho kỳ thi này</p>
            ) : questions.map((q, i) => {
              const userAns = i % 3 === 0 ? q.correctAnswer : (q.correctAnswer + 1) % 4;
              const isCorrect = userAns === q.correctAnswer;
              return (
                <div key={q.id} className="rounded-xl p-3" style={{ background: isCorrect ? "rgba(74,222,128,0.06)" : "rgba(248,113,113,0.06)", border: `1px solid ${isCorrect ? "rgba(74,222,128,0.2)" : "rgba(248,113,113,0.2)"}` }}>
                  <div className="flex items-start gap-2 mb-2">
                    {isCorrect ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#4ade80" }} /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#f87171" }} />}
                    <p className="text-xs text-white">{q.text}</p>
                  </div>
                  <div className="ml-6 grid grid-cols-2 gap-1">
                    {q.options.map((opt, oi) => (
                      <div key={oi} className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg"
                        style={{ background: oi === q.correctAnswer ? "rgba(74,222,128,0.1)" : oi === userAns && !isCorrect ? "rgba(248,113,113,0.1)" : "transparent", color: oi === q.correctAnswer ? "#4ade80" : oi === userAns && !isCorrect ? "#f87171" : DIM }}>
                        <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] flex-shrink-0"
                          style={{ background: "rgba(255,255,255,0.08)", fontWeight: 600 }}>{["A","B","C","D"][oi]}</span>
                        <span className="truncate">{opt}</span>
                      </div>
                    ))}
                  </div>
                  {q.explanation && <p className="ml-6 mt-2 text-xs" style={{ color: "#60a5fa" }}>💡 {q.explanation}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-white mb-1" style={{ fontWeight: 700, fontSize: "1.4rem" }}>Kết quả sinh viên</h1>
        <p className="text-sm" style={{ color: DIM }}>Tìm kiếm và xem chi tiết kết quả thi của từng sinh viên</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: DIM }} />
        <input type="text" placeholder="Tìm theo tên sinh viên, mã SV, email..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm outline-none"
          style={{ background: CARD, border: `1px solid ${BORDER}`, color: "#fff" }} />
        {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: DIM }}><X className="w-4 h-4" /></button>}
      </div>

      <p className="text-xs" style={{ color: DIM }}>
        Tìm thấy <span className="text-white" style={{ fontWeight: 600 }}>{filteredStudents.length}</span> / {mockStudents.length} sinh viên
      </p>

      {/* Student cards */}
      <div className="space-y-3">
        {filteredStudents.map((student) => {
          const results = getStudentResults(student.id);
          const avgScore = results.length ? (results.reduce((s, r) => s + r.score, 0) / results.length).toFixed(1) : null;
          const passed = results.filter((r) => r.score >= 5).length;
          const isExpanded = expandedStudent === student.id;

          return (
            <div key={student.id} className="rounded-2xl overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
              {/* Student header row */}
              <div
                className="flex items-center gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-white/[0.02]"
                onClick={() => setExpandedStudent(isExpanded ? null : student.id)}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: student.status === "active" ? "rgba(218,37,29,0.15)" : "rgba(107,114,128,0.15)" }}>
                  <User className="w-5 h-5" style={{ color: student.status === "active" ? PTIT : "#6b7280" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-white text-sm" style={{ fontWeight: 600 }}>{student.name}</p>
                    <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(59,130,246,0.12)", color: "#60a5fa", fontFamily: "monospace" }}>{student.studentId}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${student.status === "active" ? "bg-green-900/30 text-green-400" : "bg-gray-700/30 text-gray-400"}`}>
                      {student.status === "active" ? "Hoạt động" : "Khóa"}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: DIM }}>{student.faculty} • {student.class}</p>
                </div>
                {/* Summary stats */}
                <div className="hidden sm:flex items-center gap-6 flex-shrink-0">
                  <div className="text-center">
                    <p className="text-white text-sm" style={{ fontWeight: 700 }}>{results.length}</p>
                    <p className="text-xs" style={{ color: DIM }}>Kỳ thi</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm" style={{ fontWeight: 700, color: "#4ade80" }}>{passed}</p>
                    <p className="text-xs" style={{ color: DIM }}>Đạt</p>
                  </div>
                  {avgScore && (
                    <div className="text-center">
                      <p className="text-sm" style={{ fontWeight: 700, color: parseFloat(avgScore) >= 8 ? "#4ade80" : parseFloat(avgScore) >= 5 ? "#f59e0b" : "#f87171" }}>{avgScore}</p>
                      <p className="text-xs" style={{ color: DIM }}>Điểm TB</p>
                    </div>
                  )}
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={(e) => { e.stopPropagation(); exportStudentPDF(student.id); }}
                    className="p-1.5 rounded-lg transition-colors" style={{ color: "#60a5fa" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.12)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    title="Xuất PDF">
                    <Download className="w-4 h-4" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); printStudentReport(student.id); }}
                    className="p-1.5 rounded-lg transition-colors" style={{ color: "#a78bfa" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(167,139,250,0.12)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    title="In báo cáo">
                    <Printer className="w-4 h-4" />
                  </button>
                  {isExpanded ? <ChevronUp className="w-4 h-4" style={{ color: DIM }} /> : <ChevronDown className="w-4 h-4" style={{ color: DIM }} />}
                </div>
              </div>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="px-5 pb-4" style={{ borderTop: `1px solid ${BORDER}` }}>
                  {results.length === 0 ? (
                    <p className="py-6 text-center text-sm" style={{ color: DIM }}>Sinh viên chưa tham gia kỳ thi nào</p>
                  ) : (
                    <div className="space-y-2 mt-3">
                      <p className="text-xs mb-2" style={{ color: DIM, fontWeight: 500 }}>DANH SÁCH CÁC KỲ THI ĐÃ THAM GIA</p>
                      {results.map((result) => {
                        const exam = getExam(result.examId);
                        const isPassed = result.score >= 5;
                        return (
                          <div key={result.id} className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors"
                            style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}` }}>
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: isPassed ? "rgba(74,222,128,0.1)" : "rgba(248,113,113,0.1)" }}>
                              {isPassed ? <CheckCircle2 className="w-4 h-4" style={{ color: "#4ade80" }} /> : <XCircle className="w-4 h-4" style={{ color: "#f87171" }} />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="text-white text-xs" style={{ fontWeight: 500 }}>{exam?.name}</p>
                                <span className="text-xs" style={{ color: DIM }}>•</span>
                                <span className="text-xs" style={{ color: DIM }}>{exam?.subject}</span>
                              </div>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="flex items-center gap-1 text-xs" style={{ color: DIM }}>
                                  <BookOpen className="w-3 h-3" />{result.correctAnswers}/{result.totalQuestions} câu
                                </span>
                                <span className="flex items-center gap-1 text-xs" style={{ color: DIM }}>
                                  <Clock className="w-3 h-3" />{result.completionTime}p
                                </span>
                                <span className="text-xs" style={{ color: DIM }}>
                                  {new Date(result.submittedAt).toLocaleDateString("vi-VN")}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <ScoreBadge score={result.score} />
                              <button
                                onClick={() => setDetailExamId(result.examId)}
                                className="px-3 py-1.5 rounded-lg text-xs transition-colors"
                                style={{ background: "rgba(96,165,250,0.1)", color: "#60a5fa", border: "1px solid rgba(96,165,250,0.2)", fontWeight: 500 }}>
                                Chi tiết
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredStudents.length === 0 && (
        <div className="text-center py-12 rounded-2xl" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
          <Search className="w-10 h-10 mx-auto mb-3" style={{ color: DIM }} />
          <p style={{ color: DIM }}>Không tìm thấy sinh viên nào</p>
          <button onClick={() => setSearch("")} className="mt-2 text-sm" style={{ color: PTIT }}>Xóa tìm kiếm</button>
        </div>
      )}

      {/* Detail modal */}
      {detailExamId && expandedStudent && (
        <DetailModal
          studentId={expandedStudent}
          examId={detailExamId}
          onClose={() => setDetailExamId(null)}
        />
      )}
    </div>
  );
}
