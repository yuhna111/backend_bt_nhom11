import { mockExams, mockStudents, monthlyStats } from "../../data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, Legend,
} from "recharts";
import { Users, FileText, TrendingUp, CheckCircle, ArrowUp, Clock } from "lucide-react";

const CARD_BG = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const TEXT_DIM = "rgba(255,255,255,0.45)";

function StatCard({ label, value, sub, icon: Icon, trend, color }: {
  label: string; value: string; sub: string; icon: React.ElementType; trend?: string; color: string;
}) {
  return (
    <div className="rounded-2xl p-5 flex flex-col gap-3" style={{ background: CARD_BG, border: `1px solid ${BORDER}` }}>
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}18` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-full" style={{ background: "rgba(34,197,94,0.12)", color: "#4ade80" }}>
            <ArrowUp className="w-3 h-3" />
            {trend}
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl" style={{ color: "#fff", fontWeight: 700 }}>{value}</p>
        <p className="text-sm" style={{ color: TEXT_DIM }}>{label}</p>
      </div>
      <p className="text-xs" style={{ color: TEXT_DIM }}>{sub}</p>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl px-4 py-3" style={{ background: "#1a1a2e", border: "1px solid rgba(218,37,29,0.3)" }}>
        <p className="text-white text-xs mb-1" style={{ fontWeight: 600 }}>{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function AdminDashboard() {
  const totalStudents = mockStudents.length;
  const activeStudents = mockStudents.filter((s) => s.status === "active").length;
  const totalExams = mockExams.length;
  const endedExams = mockExams.filter((e) => e.status === "ended");
  const avgScore = endedExams.length
    ? (endedExams.reduce((s, e) => s + e.avgScore, 0) / endedExams.length).toFixed(1)
    : "—";
  const avgCompletion = endedExams.length
    ? Math.round(endedExams.reduce((s, e) => s + e.completionRate, 0) / endedExams.length)
    : 0;

  const barData = mockExams
    .filter((e) => e.participants > 0)
    .map((e) => ({ name: e.subject.split(" ").slice(-2).join(" "), participants: e.participants, avgScore: e.avgScore }));

  const statusColor: Record<string, { bg: string; text: string; label: string }> = {
    active: { bg: "rgba(34,197,94,0.12)", text: "#4ade80", label: "Đang thi" },
    upcoming: { bg: "rgba(250,204,21,0.12)", text: "#fbbf24", label: "Sắp diễn ra" },
    ended: { bg: "rgba(107,114,128,0.15)", text: "#9ca3af", label: "Đã kết thúc" },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white mb-1" style={{ fontSize: "1.4rem", fontWeight: 700 }}>Tổng quan hệ thống</h1>
        <p className="text-sm" style={{ color: TEXT_DIM }}>Thống kê dữ liệu toàn hệ thống thi trắc nghiệm PTIT</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Tổng sinh viên" value={String(totalStudents)} sub={`${activeStudents} đang hoạt động`} icon={Users} trend="+12%" color="#DA251D" />
        <StatCard label="Tổng kỳ thi" value={String(totalExams)} sub={`${endedExams.length} đã hoàn thành`} icon={FileText} trend="+3" color="#3b82f6" />
        <StatCard label="Điểm trung bình" value={`${avgScore}/10`} sub="Tính từ các kỳ đã thi" icon={TrendingUp} trend="+0.3" color="#f59e0b" />
        <StatCard label="Tỷ lệ hoàn thành" value={`${avgCompletion}%`} sub="Trên các kỳ thi kết thúc" icon={CheckCircle} trend="+5%" color="#10b981" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Participation bar chart */}
        <div className="rounded-2xl p-5" style={{ background: CARD_BG, border: `1px solid ${BORDER}` }}>
          <p className="text-white mb-1" style={{ fontWeight: 600 }}>Lượt tham gia theo kỳ thi</p>
          <p className="text-xs mb-5" style={{ color: TEXT_DIM }}>Số sinh viên tham gia từng kỳ thi</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="participants" name="Sinh viên" fill="#DA251D" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly area chart */}
        <div className="rounded-2xl p-5" style={{ background: CARD_BG, border: `1px solid ${BORDER}` }}>
          <p className="text-white mb-1" style={{ fontWeight: 600 }}>Xu hướng theo tháng</p>
          <p className="text-xs mb-5" style={{ color: TEXT_DIM }}>Lượt thi & điểm trung bình theo tháng</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyStats}>
              <defs>
                <linearGradient id="gradRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#DA251D" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#DA251D" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }} />
              <Area type="monotone" dataKey="participants" name="Lượt thi" stroke="#DA251D" strokeWidth={2} fill="url(#gradRed)" />
              <Area type="monotone" dataKey="avgScore" name="Điểm TB" stroke="#3b82f6" strokeWidth={2} fill="url(#gradBlue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent exams table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: CARD_BG, border: `1px solid ${BORDER}` }}>
        <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${BORDER}` }}>
          <div>
            <p className="text-white" style={{ fontWeight: 600 }}>Kỳ thi gần đây</p>
            <p className="text-xs mt-0.5" style={{ color: TEXT_DIM }}>Tổng cộng {totalExams} kỳ thi trong hệ thống</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {["Kỳ thi", "Môn học", "Thời gian", "Tham gia", "Điểm TB", "Hoàn thành", "Trạng thái"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs" style={{ color: TEXT_DIM, fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockExams.map((exam, i) => {
                const sc = statusColor[exam.status];
                return (
                  <tr key={exam.id} style={{ borderBottom: i < mockExams.length - 1 ? `1px solid ${BORDER}` : "none" }}
                    className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5">
                      <p className="text-white text-xs" style={{ fontWeight: 500 }}>{exam.name}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: TEXT_DIM }}>{exam.subject}</td>
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-1 text-xs" style={{ color: TEXT_DIM }}>
                        <Clock className="w-3 h-3" />{exam.duration}p
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: exam.participants > 0 ? "#fff" : TEXT_DIM }}>
                      {exam.participants > 0 ? exam.participants : "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: exam.avgScore > 0 ? "#f59e0b" : TEXT_DIM }}>
                      {exam.avgScore > 0 ? `${exam.avgScore}/10` : "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs" style={{ color: exam.completionRate > 0 ? "#4ade80" : TEXT_DIM }}>
                      {exam.completionRate > 0 ? `${exam.completionRate}%` : "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-1 rounded-full text-xs" style={{ background: sc.bg, color: sc.text }}>
                        {sc.label}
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
