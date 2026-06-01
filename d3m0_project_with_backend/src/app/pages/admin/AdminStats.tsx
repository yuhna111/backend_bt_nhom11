import { useState, useMemo } from "react";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line,
} from "recharts";
import { mockExams, mockStudents, mockExamResults } from "../../data/mockData";
import {
  Download, FileSpreadsheet, Users, TrendingUp, CheckCircle, Award,
  Filter, Calendar,
} from "lucide-react";

const CARD = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const DIM = "rgba(255,255,255,0.45)";
const PTIT_RED = "#DA251D";

const Tooltip_ = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-3 py-2 text-sm" style={{ background: "#1a1a2e", border: "1px solid rgba(218,37,29,0.3)" }}>
      <p className="text-white mb-1" style={{ fontWeight: 600 }}>{label}</p>
      {payload.map((p: any) => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

function StatCard({ label, value, sub, icon: Icon, color }: { label: string; value: string; sub: string; icon: React.ElementType; color: string }) {
  return (
    <div className="rounded-2xl p-5" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
      <p className="text-2xl text-white" style={{ fontWeight: 700 }}>{value}</p>
      <p className="text-sm mt-0.5" style={{ color: DIM }}>{label}</p>
      <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.25)" }}>{sub}</p>
    </div>
  );
}

export function AdminStats() {
  const [examFilter, setExamFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "pass" | "fail">("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const endedExams = mockExams.filter((e) => e.status === "ended");

  const filteredResults = useMemo(() => {
    return mockExamResults.filter((r) => {
      if (examFilter !== "all" && r.examId !== examFilter) return false;
      if (statusFilter === "pass" && r.score < 5) return false;
      if (statusFilter === "fail" && r.score >= 5) return false;
      if (dateFrom && r.submittedAt < dateFrom) return false;
      if (dateTo && r.submittedAt > dateTo + "T23:59:59") return false;
      return true;
    });
  }, [examFilter, statusFilter, dateFrom, dateTo]);

  const stats = useMemo(() => {
    const total = filteredResults.length;
    const passed = filteredResults.filter((r) => r.score >= 5).length;
    const avg = total ? (filteredResults.reduce((s, r) => s + r.score, 0) / total).toFixed(2) : "0";
    const avgCompletion = total ? Math.round(filteredResults.filter((r) => r.status === "completed").length / total * 100) : 0;
    return { total, passed, failed: total - passed, avg, avgCompletion };
  }, [filteredResults]);

  // Score distribution
  const scoreDistribution = useMemo(() => {
    const bins = [
      { range: "0–2", min: 0, max: 2, count: 0, color: "#ef4444" },
      { range: "2–4", min: 2, max: 4, count: 0, color: "#f97316" },
      { range: "4–5", min: 4, max: 5, count: 0, color: "#f59e0b" },
      { range: "5–7", min: 5, max: 7, count: 0, color: "#84cc16" },
      { range: "7–9", min: 7, max: 9, count: 0, color: "#10b981" },
      { range: "9–10", min: 9, max: 10.01, count: 0, color: "#22d3ee" },
    ];
    filteredResults.forEach((r) => {
      const bin = bins.find((b) => r.score >= b.min && r.score < b.max);
      if (bin) bin.count++;
    });
    return bins;
  }, [filteredResults]);

  const pieData = [
    { name: "Đạt (≥5)", value: stats.passed, color: "#10b981" },
    { name: "Không đạt (<5)", value: stats.failed, color: PTIT_RED },
  ].filter((d) => d.value > 0);

  // Per-exam stats
  const examStats = endedExams.map((exam) => ({
    name: exam.subject.split(" ").slice(-2).join(" "),
    fullName: exam.name,
    participants: mockExamResults.filter((r) => r.examId === exam.id).length,
    avgScore: exam.avgScore,
    passRate: Math.round(mockExamResults.filter((r) => r.examId === exam.id && r.score >= 5).length / Math.max(1, mockExamResults.filter((r) => r.examId === exam.id).length) * 100),
  }));

  // Excel export
  const exportExcel = () => {
    const wb = XLSX.utils.book_new();
    const rows = [
      ["STT", "Họ và tên", "Mã sinh viên", "Kỳ thi", "Điểm", "Câu đúng", "Tổng câu", "Thời gian (phút)", "Thời điểm nộp", "Trạng thái"],
      ...filteredResults.map((r, i) => {
        const student = mockStudents.find((s) => s.id === r.studentId);
        const exam = mockExams.find((e) => e.id === r.examId);
        return [
          i + 1, student?.name ?? "—", student?.studentId ?? "—",
          exam?.name ?? "—", r.score, r.correctAnswers, r.totalQuestions,
          r.completionTime, r.submittedAt, r.score >= 5 ? "Đạt" : "Không đạt",
        ];
      }),
    ];
    const ws = XLSX.utils.aoa_to_sheet(rows);
    ws["!cols"] = [{ wch: 5 }, { wch: 20 }, { wch: 14 }, { wch: 40 }, { wch: 8 }, { wch: 10 }, { wch: 10 }, { wch: 15 }, { wch: 22 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(wb, ws, "Kết quả thi");

    // Summary sheet
    const sumRows = [
      ["THỐNG KÊ TỔNG HỢP", "", ""],
      ["Tổng lượt thi", stats.total, ""],
      ["Số đạt", stats.passed, ""],
      ["Số không đạt", stats.failed, ""],
      ["Điểm trung bình", stats.avg, ""],
      ["Tỷ lệ hoàn thành", `${stats.avgCompletion}%`, ""],
    ];
    const ws2 = XLSX.utils.aoa_to_sheet(sumRows);
    XLSX.utils.book_append_sheet(wb, ws2, "Tổng hợp");
    XLSX.writeFile(wb, "thong_ke_ket_qua_thi.xlsx");
  };

  // PDF export
  const exportPDF = () => {
    const doc = new jsPDF({ orientation: "landscape" });
    doc.setFontSize(16);
    doc.setTextColor(218, 37, 29);
    doc.text("BẢNG THỐNG KÊ KẾT QUẢ THI - PTIT", 148, 18, { align: "center" });
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Xuất ngày: ${new Date().toLocaleDateString("vi-VN")}  |  Tổng: ${stats.total} kết quả  |  Điểm TB: ${stats.avg}  |  Tỷ lệ đạt: ${stats.total ? Math.round(stats.passed / stats.total * 100) : 0}%`, 148, 26, { align: "center" });
    autoTable(doc, {
      startY: 32,
      head: [["#", "Họ và tên", "Mã SV", "Kỳ thi", "Điểm", "Câu đúng", "Thời gian nộp", "Kết quả"]],
      body: filteredResults.map((r, i) => {
        const student = mockStudents.find((s) => s.id === r.studentId);
        const exam = mockExams.find((e) => e.id === r.examId);
        return [
          i + 1, student?.name ?? "—", student?.studentId ?? "—",
          (exam?.name ?? "—").slice(0, 35), r.score,
          `${r.correctAnswers}/${r.totalQuestions}`,
          new Date(r.submittedAt).toLocaleDateString("vi-VN"),
          r.score >= 5 ? "Đạt" : "Không đạt",
        ];
      }),
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [218, 37, 29], textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: [248, 248, 250] },
      didDrawCell: (data) => {
        if (data.section === "body" && data.column.index === 7) {
          const val = data.cell.raw as string;
          doc.setTextColor(val === "Đạt" ? 16 : 218, val === "Đạt" ? 163 : 37, val === "Đạt" ? 92 : 29);
        }
      },
    });
    doc.save("thong_ke_ket_qua_thi.pdf");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-white mb-1" style={{ fontWeight: 700, fontSize: "1.4rem" }}>Trang thống kê</h1>
          <p className="text-sm" style={{ color: DIM }}>Tổng hợp kết quả thi của tất cả sinh viên</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportExcel} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all"
            style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)", color: "#4ade80", fontWeight: 500 }}>
            <FileSpreadsheet className="w-4 h-4" />Excel
          </button>
          <button onClick={exportPDF} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all"
            style={{ background: "rgba(218,37,29,0.12)", border: "1px solid rgba(218,37,29,0.3)", color: "#DA251D", fontWeight: 500 }}>
            <Download className="w-4 h-4" />PDF
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Tổng lượt thi" value={String(stats.total)} sub={`${endedExams.length} kỳ thi kết thúc`} icon={Users} color={PTIT_RED} />
        <StatCard label="Đạt yêu cầu" value={`${stats.passed} (${stats.total ? Math.round(stats.passed / stats.total * 100) : 0}%)`} sub="Điểm ≥ 5.0" icon={CheckCircle} color="#10b981" />
        <StatCard label="Điểm trung bình" value={`${stats.avg}/10`} sub="Trên tất cả kỳ thi" icon={TrendingUp} color="#f59e0b" />
        <StatCard label="Tỷ lệ hoàn thành" value={`${stats.avgCompletion}%`} sub="Nộp bài đúng hạn" icon={Award} color="#6366f1" />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center flex-wrap rounded-2xl p-4" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
        <div className="flex items-center gap-2 text-sm" style={{ color: DIM }}>
          <Filter className="w-4 h-4" />Bộ lọc:
        </div>
        <select value={examFilter} onChange={(e) => setExamFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none"
          style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${BORDER}`, color: "#fff", colorScheme: "dark" }}>
          <option value="all" style={{ background: "#1a1a2e" }}>Tất cả kỳ thi</option>
          {endedExams.map((e) => <option key={e.id} value={e.id} style={{ background: "#1a1a2e" }}>{e.name}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-3 py-2 rounded-lg text-sm outline-none"
          style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${BORDER}`, color: "#fff", colorScheme: "dark" }}>
          <option value="all" style={{ background: "#1a1a2e" }}>Tất cả kết quả</option>
          <option value="pass" style={{ background: "#1a1a2e" }}>Đạt (≥5)</option>
          <option value="fail" style={{ background: "#1a1a2e" }}>Không đạt (&lt;5)</option>
        </select>
        <div className="flex items-center gap-2 text-xs" style={{ color: DIM }}>
          <Calendar className="w-3.5 h-3.5" />
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-2 py-1.5 rounded-lg text-sm outline-none" style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${BORDER}`, color: "#fff", colorScheme: "dark" }} />
          <span>→</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-2 py-1.5 rounded-lg text-sm outline-none" style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${BORDER}`, color: "#fff", colorScheme: "dark" }} />
        </div>
        {(examFilter !== "all" || statusFilter !== "all" || dateFrom || dateTo) && (
          <button onClick={() => { setExamFilter("all"); setStatusFilter("all"); setDateFrom(""); setDateTo(""); }}
            className="text-xs px-3 py-1.5 rounded-lg transition-colors" style={{ color: PTIT_RED, border: "1px solid rgba(218,37,29,0.3)" }}>
            Xóa bộ lọc
          </button>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Score distribution bar */}
        <div className="xl:col-span-2 rounded-2xl p-5" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
          <p className="text-white mb-1" style={{ fontWeight: 600 }}>Phân phối điểm số</p>
          <p className="text-xs mb-5" style={{ color: DIM }}>{filteredResults.length} kết quả được lọc</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={scoreDistribution} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="range" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<Tooltip_ />} />
              <Bar dataKey="count" name="Số SV" radius={[6, 6, 0, 0]}>
                {scoreDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pass/Fail pie */}
        <div className="rounded-2xl p-5" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
          <p className="text-white mb-1" style={{ fontWeight: 600 }}>Tỷ lệ Đạt / Không đạt</p>
          <p className="text-xs mb-3" style={{ color: DIM }}>Ngưỡng đạt: điểm ≥ 5.0</p>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Legend wrapperStyle={{ color: DIM, fontSize: 12 }} />
                <Tooltip formatter={(v, n) => [`${v} SV`, n]} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-40" style={{ color: DIM }}>Không có dữ liệu</div>
          )}
        </div>
      </div>

      {/* Per-exam line chart */}
      <div className="rounded-2xl p-5" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
        <p className="text-white mb-1" style={{ fontWeight: 600 }}>So sánh các kỳ thi</p>
        <p className="text-xs mb-5" style={{ color: DIM }}>Lượt tham gia, điểm TB và tỷ lệ đạt theo từng kỳ</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={examStats}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<Tooltip_ />} />
            <Legend wrapperStyle={{ color: DIM, fontSize: 12 }} />
            <Line type="monotone" dataKey="participants" name="Lượt thi" stroke={PTIT_RED} strokeWidth={2} dot={{ r: 4, fill: PTIT_RED }} />
            <Line type="monotone" dataKey="avgScore" name="Điểm TB" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4, fill: "#f59e0b" }} />
            <Line type="monotone" dataKey="passRate" name="% Đạt" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: "#10b981" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Results table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
        <div className="px-5 py-3.5 flex items-center justify-between" style={{ borderBottom: `1px solid ${BORDER}` }}>
          <div>
            <p className="text-white" style={{ fontWeight: 600 }}>Bảng kết quả chi tiết</p>
            <p className="text-xs mt-0.5" style={{ color: DIM }}>Hiển thị {filteredResults.length} kết quả</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[820px]">
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {["#", "Họ và tên", "Mã SV", "Kỳ thi", "Điểm", "Câu đúng", "Thời gian", "Nộp lúc", "Kết quả"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs" style={{ color: DIM, fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredResults.length === 0 && (
                <tr><td colSpan={9} className="text-center py-10" style={{ color: DIM }}>Không có kết quả nào</td></tr>
              )}
              {filteredResults.map((r, i) => {
                const student = mockStudents.find((s) => s.id === r.studentId);
                const exam = mockExams.find((e) => e.id === r.examId);
                const isPassed = r.score >= 5;
                return (
                  <tr key={r.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: i < filteredResults.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                    <td className="px-4 py-3 text-xs" style={{ color: DIM }}>{i + 1}</td>
                    <td className="px-4 py-3 text-xs text-white" style={{ fontWeight: 500 }}>{student?.name}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(59,130,246,0.12)", color: "#60a5fa", fontFamily: "monospace" }}>{student?.studentId}</span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: DIM, maxWidth: "200px" }}>
                      <p className="truncate">{exam?.name}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm" style={{ fontWeight: 700, color: r.score >= 8 ? "#4ade80" : r.score >= 5 ? "#f59e0b" : "#f87171" }}>{r.score}</span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: DIM }}>{r.correctAnswers}/{r.totalQuestions}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: DIM }}>{r.completionTime}p</td>
                    <td className="px-4 py-3 text-xs" style={{ color: DIM }}>{new Date(r.submittedAt).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" })}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: isPassed ? "rgba(74,222,128,0.12)" : "rgba(248,113,113,0.12)", color: isPassed ? "#4ade80" : "#f87171" }}>
                        {isPassed ? "Đạt" : "Không đạt"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
