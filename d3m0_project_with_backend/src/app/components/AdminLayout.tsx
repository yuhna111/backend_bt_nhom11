import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  LayoutDashboard, FileText, Users, LogOut,
  Menu, X, ChevronRight, ShieldCheck, BarChart2, GraduationCap, BookOpen, Award,
} from "lucide-react";
import ptitLogo from "figma:asset/d24a1cc7a38aa106c3fbabdda2ff0ef87eeeab63.png";

const navItems = [
  { path: "/admin", label: "Tổng quan", icon: LayoutDashboard, exact: true },
  { path: "/admin/exams", label: "Quản lý kỳ thi", icon: FileText, exact: false },
  { path: "/admin/users", label: "Quản lý người dùng", icon: Users, exact: false },
  { path: "/admin/stats", label: "Thống kê", icon: BarChart2, exact: false },
  { path: "/admin/student-results", label: "Kết quả sinh viên", icon: GraduationCap, exact: false },
  { path: "/admin/backend-docs", label: "Backend Docs", icon: BookOpen, exact: false },
  { path: "/admin/summary", label: "📋 Tổng kết báo cáo", icon: Award, exact: false },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const admin = JSON.parse(localStorage.getItem("admin") || '{"name":"Admin"}');

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  const isActive = (path: string, exact: boolean) =>
    exact ? location.pathname === path : location.pathname.startsWith(path);

  const SidebarContent = () => (
    <div className="flex flex-col h-full" style={{ background: "#1a1a2e" }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="rounded-xl p-2 flex-shrink-0" style={{ background: "rgba(218,37,29,0.15)", border: "1px solid rgba(218,37,29,0.25)" }}>
          <img src={ptitLogo} alt="PTIT" className="w-8 h-8 object-contain" />
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm truncate" style={{ fontWeight: 700 }}>PTIT Admin</p>
          <p className="text-gray-500 text-xs truncate">Quản trị hệ thống</p>
        </div>
      </div>

      {/* Admin badge */}
      <div className="mx-4 mt-4 mb-2 px-3 py-2.5 rounded-xl flex items-center gap-2.5" style={{ background: "rgba(218,37,29,0.1)", border: "1px solid rgba(218,37,29,0.2)" }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#DA251D" }}>
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-white text-xs truncate" style={{ fontWeight: 600 }}>{admin.name}</p>
          <p className="text-xs" style={{ color: "rgba(218,37,29,0.8)" }}>Administrator</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-1">
        <p className="text-xs px-2 mb-2 tracking-widest" style={{ color: "rgba(255,255,255,0.25)" }}>MENU CHÍNH</p>
        {navItems.map(({ path, label, icon: Icon, exact }) => {
          const active = isActive(path, exact);
          return (
            <button
              key={path}
              onClick={() => { navigate(path); setSidebarOpen(false); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left"
              style={{
                background: active ? "rgba(218,37,29,0.15)" : "transparent",
                color: active ? "#DA251D" : "rgba(255,255,255,0.55)",
                border: active ? "1px solid rgba(218,37,29,0.25)" : "1px solid transparent",
                fontWeight: active ? 600 : 400,
              }}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1 truncate">{label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#DA251D" }} />}
            </button>
          );
        })}
      </nav>

      {/* Bottom logout */}
      <div className="px-3 pb-5" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all mt-3"
          style={{ color: "rgba(255,255,255,0.4)" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(218,37,29,0.1)"; e.currentTarget.style.color = "#DA251D"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
        >
          <LogOut className="w-4 h-4" />
          <span>Đăng xuất</span>
        </button>
        <button
          onClick={() => navigate("/")}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-all mt-1"
          style={{ color: "rgba(255,255,255,0.25)" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.25)"; }}
        >
          ← Về trang sinh viên
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0f0f1a" }}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 xl:w-64 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-50 flex flex-col w-64 flex-shrink-0">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-5 py-3.5 flex-shrink-0" style={{ background: "#1a1a2e", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: "rgba(255,255,255,0.5)" }}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-sm">
              <span style={{ color: "rgba(255,255,255,0.35)" }}>Admin</span>
              <ChevronRight className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.2)" }} />
              <span style={{ color: "#fff", fontWeight: 500 }}>
                {navItems.find((n) => isActive(n.path, n.exact))?.label ?? "Dashboard"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "#DA251D" }}>
                <ShieldCheck className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{admin.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all"
              style={{ color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.1)" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(218,37,29,0.4)"; e.currentTarget.style.color = "#DA251D"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6" style={{ background: "#0f0f1a" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}