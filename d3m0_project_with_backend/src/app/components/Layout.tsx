import { Outlet, useNavigate, useLocation } from "react-router";
import { Button } from "./ui/button";
import { LogOut, Home, FileText, User } from "lucide-react";
import ptitLogo from "figma:asset/d24a1cc7a38aa106c3fbabdda2ff0ef87eeeab63.png";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user") || '{"name":"Người dùng"}');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <img
                src={ptitLogo}
                alt="PTIT Logo"
                className="w-10 h-10 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold" style={{ color: '#DA251D' }}>
                  PTIT Online Exam
                </h1>
                <p className="text-xs text-gray-500">Hệ thống thi trắc nghiệm trực tuyến</p>
              </div>
            </div>

            {/* User info and logout */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-[#DA251D] flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium">{user.name}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-gray-600 hover:text-[#DA251D]"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Đăng xuất
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <button
              onClick={() => navigate("/")}
              className={`px-4 py-3 flex items-center space-x-2 border-b-2 transition-colors ${
                location.pathname === "/"
                  ? "border-[#DA251D] text-[#DA251D]"
                  : "border-transparent text-gray-600 hover:text-[#DA251D]"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Trang chủ</span>
            </button>
            <button
              onClick={() => navigate("/exams")}
              className={`px-4 py-3 flex items-center space-x-2 border-b-2 transition-colors ${
                location.pathname === "/exams"
                  ? "border-[#DA251D] text-[#DA251D]"
                  : "border-transparent text-gray-600 hover:text-[#DA251D]"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Danh sách bài thi</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}