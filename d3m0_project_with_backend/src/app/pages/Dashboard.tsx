import { useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { BookOpen, Clock, TrendingUp, Award } from "lucide-react";

export function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    { icon: BookOpen, label: "Bài thi khả dụng", value: "12", color: "bg-blue-100 text-blue-600" },
    { icon: Clock, label: "Bài thi đã hoàn thành", value: "8", color: "bg-green-100 text-green-600" },
    { icon: TrendingUp, label: "Điểm trung bình", value: "8.5", color: "bg-yellow-100 text-yellow-600" },
    { icon: Award, label: "Bài đạt điểm cao", value: "5", color: "bg-red-100 text-red-600" },
  ];

  const recentExams = [
    { id: 1, name: "Lập trình hướng đối tượng - Giữa kỳ", date: "28/02/2026", score: 8.5, status: "completed" },
    { id: 2, name: "Cấu trúc dữ liệu và giải thuật - Cuối kỳ", date: "25/02/2026", score: 9.0, status: "completed" },
    { id: 3, name: "Cơ sở dữ liệu - Thực hành", date: "20/02/2026", score: 7.5, status: "completed" },
  ];

  const upcomingExams = [
    { id: 4, name: "Mạng máy tính - Giữa kỳ", date: "03/03/2026", duration: "90 phút" },
    { id: 5, name: "Hệ điều hành - Cuối kỳ", date: "05/03/2026", duration: "120 phút" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Chào mừng trở lại!</h1>
        <p className="text-gray-600 mt-2">Theo dõi tiến độ học tập và tham gia các bài kiểm tra</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Exams */}
        <Card>
          <CardHeader>
            <CardTitle>Bài thi gần đây</CardTitle>
            <CardDescription>Kết quả các bài thi đã hoàn thành</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentExams.map((exam) => (
                <div key={exam.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{exam.name}</p>
                    <p className="text-sm text-gray-500">{exam.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold" style={{ color: exam.score >= 8 ? '#10b981' : '#f59e0b' }}>
                      {exam.score}
                    </p>
                    <p className="text-xs text-gray-500">điểm</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Exams */}
        <Card>
          <CardHeader>
            <CardTitle>Bài thi sắp tới</CardTitle>
            <CardDescription>Các bài thi bạn cần tham gia</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="p-4 bg-red-50 rounded-lg border border-red-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{exam.name}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {exam.duration}
                        </span>
                        <span>{exam.date}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-[#DA251D] hover:bg-[#b51d16] text-white"
                      onClick={() => navigate(`/exams/${exam.id}/take`)}
                    >
                      Bắt đầu
                    </Button>
                  </div>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full border-[#DA251D] text-[#DA251D] hover:bg-red-50"
                onClick={() => navigate("/exams")}
              >
                Xem tất cả bài thi
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
