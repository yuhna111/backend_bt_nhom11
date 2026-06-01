import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle2, XCircle, Award, TrendingUp, Clock, RotateCcw, Home, ChevronDown, ChevronUp, MinusCircle } from "lucide-react";
import { Progress } from "../components/ui/progress";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const DEMO_RESULT = {
  score: "7.5",
  correctAnswers: 22,
  totalQuestions: 30,
  completionTime: 48,
  answers: { 1: 0, 2: 0, 3: 1, 4: 0, 5: 2, 6: 1, 7: 0, 8: 2, 9: 1, 10: 0 },
  questions: Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    question: `Câu ${i + 1}: Trong lập trình hướng đối tượng, khái niệm nào mô tả việc che giấu chi tiết triển khai và chỉ hiển thị giao diện cần thiết cho người dùng?`,
    options: ["Tính đóng gói (Encapsulation)", "Tính kế thừa (Inheritance)", "Tính đa hình (Polymorphism)", "Tính trừu tượng (Abstraction)"],
    correctAnswer: 0,
    explanation: "Encapsulation (đóng gói) che giấu dữ liệu nội bộ và chỉ cho phép truy cập qua các phương thức công khai.",
  })),
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white rounded-xl px-3 py-2 shadow-lg border border-gray-100 text-sm">
        <p className="text-gray-700" style={{ fontWeight: 600 }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: <span style={{ fontWeight: 600 }}>{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function ExamResult() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expandedSection, setExpandedSection] = useState<string | null>("overview");
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const resultData = localStorage.getItem(`exam-result-${id}`);
  const result = resultData ? JSON.parse(resultData) : DEMO_RESULT;

  const score = parseFloat(result.score);
  const correct = result.correctAnswers;
  const total = result.totalQuestions;
  const wrong = total - correct - (result.unanswered ?? 0);
  const unanswered = total - correct - wrong;
  const percentage = (correct / total) * 100;
  const isPassed = score >= 5;
  const completionTime = result.completionTime ?? 48;

  const pieData = [
    { name: "Câu đúng", value: correct, color: "#10b981" },
    { name: "Câu sai", value: wrong, color: "#DA251D" },
    ...(unanswered > 0 ? [{ name: "Chưa trả lời", value: unanswered, color: "#d1d5db" }] : []),
  ];

  const scoreRanges = [
    { range: "0-2", count: 0 }, { range: "2-4", count: 2 }, { range: "4-6", count: 5 },
    { range: "6-8", count: 8 }, { range: "8-10", count: 3 },
  ];
  const myRange = score <= 2 ? "0-2" : score <= 4 ? "2-4" : score <= 6 ? "4-6" : score <= 8 ? "6-8" : "8-10";

  const displayedQuestions = showAllQuestions ? result.questions : result.questions?.slice(0, 10);

  const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
    <Card>
      <button
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors rounded-t-xl"
        onClick={() => setExpandedSection(expandedSection === id ? null : id)}
      >
        <h3 className="text-gray-900 text-sm" style={{ fontWeight: 600 }}>{title}</h3>
        {expandedSection === id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {expandedSection === id && <div className="px-6 pb-6">{children}</div>}
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-10">
      {/* Score Hero */}
      <Card className="overflow-hidden" style={{ border: `2px solid ${isPassed ? "#10b981" : "#f59e0b"}` }}>
        <div className="h-2" style={{ background: `linear-gradient(90deg, ${isPassed ? "#10b981" : "#f59e0b"}, ${isPassed ? "#34d399" : "#fbbf24"})` }} />
        <CardContent className="p-7">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-shrink-0 text-center">
              <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${isPassed ? "bg-green-100" : "bg-yellow-100"}`}>
                {isPassed ? <CheckCircle2 className="w-12 h-12 text-green-600" /> : <Award className="w-12 h-12 text-yellow-600" />}
              </div>
              <span style={{ fontSize: "3rem", fontWeight: 800, color: isPassed ? "#10b981" : "#f59e0b", lineHeight: 1.1 }}>{result.score}</span>
              <span className="text-gray-400 text-lg">/10</span>
              <p className="text-xs text-gray-500 mt-1">{isPassed ? "✅ ĐẠT YÊU CẦU" : "⚠️ CHƯA ĐẠT"}</p>
            </div>
            <div className="flex-1 w-full">
              <h1 className="text-gray-900 mb-1" style={{ fontWeight: 700, fontSize: "1.2rem" }}>Lập trình hướng đối tượng - Giữa kỳ</h1>
              <p className="text-gray-500 text-sm mb-4">{isPassed ? "🎉 Chúc mừng! Bạn đã hoàn thành xuất sắc bài thi." : "💪 Cố gắng hơn ở lần thi tiếp theo nhé!"}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: CheckCircle2, label: "Câu đúng", value: `${correct}/${total}`, color: "#10b981", bg: "#f0fdf4" },
                  { icon: XCircle, label: "Tỷ lệ đúng", value: `${percentage.toFixed(0)}%`, color: "#DA251D", bg: "#fef2f2" },
                  { icon: Clock, label: "Thời gian", value: `${completionTime}p`, color: "#6366f1", bg: "#eef2ff" },
                ].map(({ icon: Icon, label, value, color, bg }) => (
                  <div key={label} className="rounded-xl p-3 text-center" style={{ background: bg }}>
                    <Icon className="w-4 h-4 mx-auto mb-1" style={{ color }} />
                    <p style={{ color, fontWeight: 700 }}>{value}</p>
                    <p className="text-xs text-gray-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Charts */}
      <Section id="overview" title="📊 Thống kê kết quả">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
          {/* Pie chart */}
          <div>
            <p className="text-sm text-gray-600 mb-3" style={{ fontWeight: 500 }}>Phân bố câu trả lời</p>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                    {pieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, n) => [v, n]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 text-sm min-w-[120px]">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.color }} />
                    <span className="text-gray-600">{d.name}</span>
                    <span style={{ fontWeight: 700, color: d.color }}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Bar chart - score distribution */}
          <div>
            <p className="text-sm text-gray-600 mb-3" style={{ fontWeight: 500 }}>Phân phối điểm số lớp</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={scoreRanges} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Số SV" radius={[4, 4, 0, 0]}
                  fill="#DA251D"
                  opacity={0.9}
                  label={({ x, y, width, value, range }: any) => (
                    range === myRange ? (
                      <text x={x + width / 2} y={y - 4} textAnchor="middle" fill="#DA251D" fontSize={10} fontWeight={700}>Bạn</text>
                    ) : null
                  )}
                />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-gray-400 text-center mt-1">Điểm của bạn: <span style={{ color: "#DA251D", fontWeight: 600 }}>{score} (nhóm {myRange})</span></p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5 pt-4 border-t border-gray-100">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Tỷ lệ hoàn thành</span>
            <span style={{ fontWeight: 600, color: "#DA251D" }}>{correct}/{total} câu đúng ({percentage.toFixed(1)}%)</span>
          </div>
          <Progress value={percentage} className="h-3" />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>0%</span>
            <span>Yêu cầu đạt: 50%</span>
            <span>100%</span>
          </div>
        </div>
      </Section>

      {/* Detailed answers */}
      <Section id="answers" title="📋 Đáp án chi tiết">
        <div className="space-y-3 mt-2">
          {displayedQuestions?.map((question: any, index: number) => {
            const userAnswer = result.answers?.[question.id];
            const isCorrect = userAnswer === question.correctAnswer;
            const notAnswered = userAnswer === undefined;

            return (
              <div key={question.id}
                className={`p-4 rounded-xl border ${isCorrect ? "border-green-200 bg-green-50" : notAnswered ? "border-gray-200 bg-gray-50" : "border-red-200 bg-red-50"}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${isCorrect ? "bg-green-500" : notAnswered ? "bg-gray-400" : "bg-red-500"}`}>
                    {isCorrect ? <CheckCircle2 className="w-4 h-4 text-white" /> : notAnswered ? <MinusCircle className="w-4 h-4 text-white" /> : <XCircle className="w-4 h-4 text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-sm mb-3" style={{ fontWeight: 500 }}>
                      <span className="text-gray-500">Câu {index + 1}: </span>
                      {question.question}
                    </p>
                    <div className="space-y-1.5">
                      {question.options.map((opt: string, oi: number) => {
                        const isCorrectOpt = oi === question.correctAnswer;
                        const isUserOpt = oi === userAnswer;
                        return (
                          <div key={oi} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border ${isCorrectOpt ? "bg-green-100 border-green-300 text-green-800" : isUserOpt && !isCorrect ? "bg-red-100 border-red-300 text-red-800" : "bg-white border-transparent text-gray-600"}`}>
                            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-xs flex-shrink-0"
                              style={{ borderColor: isCorrectOpt ? "#16a34a" : isUserOpt && !isCorrect ? "#dc2626" : "#d1d5db", fontWeight: 600, background: isCorrectOpt ? "#dcfce7" : isUserOpt && !isCorrect ? "#fee2e2" : "#f9fafb", color: isCorrectOpt ? "#16a34a" : isUserOpt && !isCorrect ? "#dc2626" : "#6b7280" }}>
                              {String.fromCharCode(65 + oi)}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {isCorrectOpt && <span className="text-green-600 text-xs" style={{ fontWeight: 600 }}>✓ Đáp án đúng</span>}
                            {isUserOpt && !isCorrect && <span className="text-red-600 text-xs" style={{ fontWeight: 600 }}>✗ Bạn chọn</span>}
                          </div>
                        );
                      })}
                    </div>
                    {question.explanation && (
                      <p className="mt-3 text-xs text-gray-600 bg-white rounded-lg px-3 py-2 border border-gray-200">
                        <span className="text-blue-600" style={{ fontWeight: 600 }}>💡 Giải thích: </span>
                        {question.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {result.questions?.length > 10 && (
            <button
              onClick={() => setShowAllQuestions(!showAllQuestions)}
              className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-gray-500 text-sm hover:border-[#DA251D] hover:text-[#DA251D] transition-colors"
            >
              {showAllQuestions ? "Thu gọn" : `Xem thêm ${result.questions.length - 10} câu hỏi còn lại`}
            </button>
          )}
        </div>
      </Section>

      {/* Actions */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <Button variant="outline" className="border-gray-300 text-gray-600 hover:border-[#DA251D] hover:text-[#DA251D] gap-2"
          onClick={() => navigate("/exams")}>
          <RotateCcw className="w-4 h-4" />Thi lại
        </Button>
        <Button variant="outline" className="border-[#DA251D] text-[#DA251D] hover:bg-red-50 gap-2"
          onClick={() => navigate("/exams")}>
          Danh sách bài thi
        </Button>
        <Button className="bg-[#DA251D] hover:bg-[#b51d16] text-white gap-2"
          onClick={() => navigate("/")}>
          <Home className="w-4 h-4" />Trang chủ
        </Button>
      </div>
    </div>
  );
}
