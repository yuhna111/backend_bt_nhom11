import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Clock, FileText, Calendar, Search, X, Dumbbell, BookOpen, GraduationCap } from "lucide-react";

type StatusFilter = "all" | "available" | "completed";
type TypeFilter = "all" | "practice" | "midterm" | "final";

const examTypeConfig = {
  practice: { label: "Luyện tập", icon: Dumbbell, color: "#6366f1", bg: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  midterm: { label: "Giữa kỳ", icon: BookOpen, color: "#f59e0b", bg: "bg-amber-50 text-amber-700 border-amber-200" },
  final: { label: "Cuối kỳ", icon: GraduationCap, color: "#DA251D", bg: "bg-red-50 text-[#DA251D] border-red-200" },
};

const statusConfig = {
  available: { label: "Có thể thi", bg: "bg-green-100 text-green-700" },
  completed: { label: "Đã làm", bg: "bg-gray-100 text-gray-600" },
  upcoming: { label: "Sắp diễn ra", bg: "bg-blue-100 text-blue-700" },
};

export function ExamList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  const exams = [
    { id: 1, name: "Kiểm tra giữa kỳ - Lập trình Web", subject: "Lập trình Web", questions: 40, duration: 60, date: "10/03/2025", status: "completed", score: 8.5, examType: "midterm" as const, accessType: "scheduled" as const },
    { id: 2, name: "Thi cuối kỳ - Cơ sở dữ liệu", subject: "Cơ sở dữ liệu", questions: 60, duration: 90, date: "15/03/2025", status: "available", examType: "final" as const, accessType: "scheduled" as const },
    { id: 3, name: "Kiểm tra cuối kỳ - Mạng máy tính", subject: "Mạng máy tính", questions: 50, duration: 75, date: "02/04/2025", status: "upcoming", examType: "final" as const, accessType: "scheduled" as const },
    { id: 4, name: "Giữa kỳ - Lập trình hướng đối tượng", subject: "Lập trình Java", questions: 45, duration: 60, date: "20/02/2025", status: "completed", score: 8.0, examType: "midterm" as const, accessType: "scheduled" as const },
    { id: 5, name: "Cuối kỳ - Toán rời rạc", subject: "Toán rời rạc", questions: 50, duration: 90, date: "28/02/2025", status: "completed", score: 7.5, examType: "final" as const, accessType: "scheduled" as const },
    { id: 6, name: "Luyện tập - An toàn thông tin", subject: "An toàn thông tin", questions: 40, duration: 60, date: "Tự do", status: "available", examType: "practice" as const, accessType: "free" as const },
    { id: 7, name: "Luyện tập - Cấu trúc dữ liệu", subject: "CTDL & Giải thuật", questions: 30, duration: 45, date: "Tự do", status: "available", examType: "practice" as const, accessType: "free" as const },
    { id: 8, name: "Luyện tập - Hệ điều hành", subject: "Hệ điều hành", questions: 35, duration: 50, date: "Tự do", status: "available", examType: "practice" as const, accessType: "free" as const },
  ];

  const filtered = exams.filter((e) => {
    const q = search.toLowerCase();
    const matchSearch = !q || e.name.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || e.status === statusFilter;
    const matchType = typeFilter === "all" || e.examType === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Danh sách bài thi</h1>
        <p className="text-gray-500 mt-1 text-sm">Tất cả các kỳ thi và bài luyện tập</p>
      </div>

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text" placeholder="Tìm theo tên bài thi, môn học..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 bg-white text-sm outline-none transition-all focus:border-[#DA251D]"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Status filter */}
          <div className="flex gap-1.5 bg-gray-100 rounded-xl p-1">
            {(["all", "available", "completed"] as StatusFilter[]).map((s) => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className="px-3 py-1.5 rounded-lg text-xs transition-all"
                style={{
                  background: statusFilter === s ? "#DA251D" : "transparent",
                  color: statusFilter === s ? "#fff" : "#6b7280",
                  fontWeight: statusFilter === s ? 600 : 400,
                }}>
                {s === "all" ? "Tất cả" : s === "available" ? "Có thể thi" : "Đã làm"}
              </button>
            ))}
          </div>

          {/* Type filter */}
          <div className="flex gap-1.5 bg-gray-100 rounded-xl p-1">
            {(["all", "practice", "midterm", "final"] as TypeFilter[]).map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)}
                className="px-3 py-1.5 rounded-lg text-xs transition-all"
                style={{
                  background: typeFilter === t ? "#DA251D" : "transparent",
                  color: typeFilter === t ? "#fff" : "#6b7280",
                  fontWeight: typeFilter === t ? 600 : 400,
                }}>
                {t === "all" ? "Tất cả loại" : examTypeConfig[t].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Tổng bài thi", value: exams.length, color: "#DA251D" },
          { label: "Có thể thi", value: exams.filter((e) => e.status === "available").length, color: "#10b981" },
          { label: "Đã hoàn thành", value: exams.filter((e) => e.status === "completed").length, color: "#6366f1" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl p-3 text-center border border-gray-100">
            <p style={{ color, fontWeight: 700, fontSize: "1.25rem" }}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500">Hiển thị <span className="text-gray-900" style={{ fontWeight: 600 }}>{filtered.length}</span> / {exams.length} bài thi</p>

      {/* Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((exam) => {
          const typeConf = examTypeConfig[exam.examType];
          const sConf = statusConfig[exam.status as keyof typeof statusConfig];
          const TypeIcon = typeConf.icon;
          const isAvailable = exam.status === "available";
          const isCompleted = exam.status === "completed";
          const isUpcoming = exam.status === "upcoming";

          return (
            <Card key={exam.id} className="hover:shadow-md transition-all border border-gray-100 overflow-hidden group">
              {/* Color bar */}
              <div className="h-1" style={{ background: typeConf.color }} />
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${typeConf.bg}`} style={{ fontWeight: 500 }}>
                        <TypeIcon className="w-3 h-3" />
                        {typeConf.label}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${sConf.bg}`} style={{ fontWeight: 500 }}>
                        {sConf.label}
                      </span>
                    </div>
                    <CardTitle className="text-sm leading-snug text-gray-800 group-hover:text-[#DA251D] transition-colors">{exam.name}</CardTitle>
                    <CardDescription className="mt-1 text-xs">{exam.subject}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-gray-400" />
                    <span>{exam.questions} câu hỏi</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{exam.duration} phút</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{exam.accessType === "free" ? "Tự do, không giới hạn" : `Ngày thi: ${exam.date}`}</span>
                  </div>
                </div>

                {isCompleted && exam.score !== undefined && (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg" style={{ background: exam.score >= 5 ? "#f0fdf4" : "#fef9c3", border: `1px solid ${exam.score >= 5 ? "#bbf7d0" : "#fef08a"}` }}>
                    <span className="text-xs text-gray-600">Điểm số</span>
                    <span style={{ fontWeight: 700, fontSize: "1.1rem", color: exam.score >= 8 ? "#16a34a" : exam.score >= 5 ? "#65a30d" : "#ca8a04" }}>
                      {exam.score}<span className="text-gray-400 text-xs font-normal">/10</span>
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  {isAvailable && (
                    <Button className="flex-1 text-white text-xs h-8"
                      style={{ background: "#DA251D" }}
                      onClick={() => navigate(`/exams/${exam.id}/take`)}>
                      Bắt đầu thi
                    </Button>
                  )}
                  {isCompleted && (
                    <Button variant="outline" className="flex-1 border-[#DA251D] text-[#DA251D] hover:bg-red-50 text-xs h-8"
                      onClick={() => navigate(`/exams/${exam.id}/result`)}>
                      Xem kết quả
                    </Button>
                  )}
                  {isUpcoming && (
                    <Button disabled variant="outline" className="flex-1 text-xs h-8 cursor-not-allowed">
                      Chưa mở
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Search className="w-7 h-7 text-gray-400" />
          </div>
          <p className="text-gray-500" style={{ fontWeight: 500 }}>Không tìm thấy bài thi nào</p>
          <p className="text-gray-400 text-sm mt-1">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
          <button onClick={() => { setSearch(""); setStatusFilter("all"); setTypeFilter("all"); }}
            className="mt-3 text-sm text-[#DA251D] hover:underline">
            Xóa bộ lọc
          </button>
        </div>
      )}
    </div>
  );
}
