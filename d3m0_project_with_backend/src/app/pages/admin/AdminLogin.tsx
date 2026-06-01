import { useState } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, ShieldCheck, Lock, UserCog, ChevronRight, ArrowLeft } from "lucide-react";
import ptitLogo from "figma:asset/d24a1cc7a38aa106c3fbabdda2ff0ef87eeeab63.png";

export function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({ username: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [loginFailed, setLoginFailed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginFailed(false);
    const errs = { username: "", password: "" };
    let ok = true;
    if (!username.trim()) { errs.username = "Vui lòng nhập tên đăng nhập"; ok = false; }
    if (!password.trim()) { errs.password = "Vui lòng nhập mật khẩu"; ok = false; }
    setErrors(errs);
    if (!ok) return;

    setIsLoading(true);
    setTimeout(() => {
      // Mock: admin/admin123
      if (username === "admin" && password === "admin123") {
        localStorage.setItem("admin", JSON.stringify({ username, name: "Quản trị viên", role: "admin" }));
        navigate("/admin");
      } else {
        setIsLoading(false);
        setLoginFailed(true);
      }
    }, 900);
  };

  const inputCls = (err: string) => ({
    borderColor: err ? "#b91c1c" : "#374151",
    boxShadow: err ? "0 0 0 3px rgba(185,28,28,0.15)" : "none",
  });

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT – dark brand panel ── */}
      <div
        className="hidden lg:flex lg:w-[45%] xl:w-[50%] flex-col relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #DA251D, transparent)" }} />
        <div className="absolute bottom-10 left-0 w-64 h-64 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #DA251D, transparent)" }} />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "radial-gradient(circle, #DA251D 1px, transparent 1px)", backgroundSize: "32px 32px" }}
        />

        {/* Shield decorative icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
          <ShieldCheck className="w-96 h-96 text-white" />
        </div>

        <div className="relative z-10 flex flex-col h-full p-12 xl:p-14">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="rounded-2xl p-2.5" style={{ background: "rgba(218,37,29,0.15)", border: "1px solid rgba(218,37,29,0.3)" }}>
              <img src={ptitLogo} alt="PTIT Logo" className="w-12 h-12 object-contain" />
            </div>
            <div>
              <p className="text-gray-300 text-xs tracking-widest uppercase">Học viện Công nghệ Bưu chính Viễn thông</p>
              <p className="text-gray-500 text-xs">Posts and Telecommunications Institute of Technology</p>
            </div>
          </div>

          {/* Hero */}
          <div className="my-auto">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6" style={{ background: "rgba(218,37,29,0.15)", border: "1px solid rgba(218,37,29,0.3)" }}>
              <div className="w-2 h-2 rounded-full bg-[#DA251D] animate-pulse" />
              <span className="text-gray-300 text-xs">Cổng quản trị hệ thống</span>
            </div>

            <h1 className="mb-4" style={{ fontSize: "2.4rem", fontWeight: 700, lineHeight: 1.2, color: "#fff" }}>
              Trang quản trị<br />
              <span style={{ color: "#DA251D" }}>Admin</span><br />
              PTIT Exam
            </h1>
            <p className="mb-10 max-w-sm" style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
              Truy cập vào bảng điều khiển quản trị để quản lý kỳ thi, người dùng và theo dõi thống kê hệ thống.
            </p>

            {/* Feature list */}
            {[
              { icon: UserCog, text: "Quản lý tài khoản sinh viên" },
              { icon: ShieldCheck, text: "Quản lý kỳ thi & câu hỏi" },
              { icon: ChevronRight, text: "Xem báo cáo & thống kê" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(218,37,29,0.15)" }}>
                  <Icon className="w-4 h-4" style={{ color: "#DA251D" }} />
                </div>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.3)" }}>
              Chỉ dành cho quản trị viên được ủy quyền. Mọi hoạt động đăng nhập đều được ghi lại.
            </p>
          </div>
        </div>
      </div>

      {/* ── RIGHT – login form ── */}
      <div className="w-full lg:w-[55%] xl:w-[50%] flex flex-col" style={{ background: "#0f0f1a" }}>
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 p-5" style={{ background: "#1a1a2e" }}>
          <div className="rounded-xl p-1.5" style={{ background: "rgba(218,37,29,0.15)", border: "1px solid rgba(218,37,29,0.3)" }}>
            <img src={ptitLogo} alt="PTIT" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <p className="text-white text-sm" style={{ fontWeight: 600 }}>PTIT Admin Panel</p>
            <p className="text-gray-500 text-xs">Cổng quản trị hệ thống</p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-12 lg:px-14">
          <div className="w-full max-w-md">
            {/* Back button */}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 text-sm mb-8 transition-colors"
              style={{ color: "rgba(255,255,255,0.4)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#DA251D")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại trang sinh viên
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(218,37,29,0.15)", border: "1px solid rgba(218,37,29,0.3)" }}>
                <ShieldCheck className="w-5 h-5" style={{ color: "#DA251D" }} />
              </div>
              <div>
                <h2 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 700 }}>Đăng nhập Admin</h2>
              </div>
            </div>
            <p className="mb-8 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Chỉ dành cho quản trị viên được ủy quyền</p>

            {/* Error alert */}
            {loginFailed && (
              <div className="mb-5 px-4 py-3 rounded-xl flex items-center gap-2" style={{ background: "rgba(218,37,29,0.12)", border: "1px solid rgba(218,37,29,0.3)" }}>
                <span className="text-[#DA251D] text-lg">⚠</span>
                <p className="text-sm" style={{ color: "#ff7070" }}>Tên đăng nhập hoặc mật khẩu không đúng. Thử lại với <b>admin / admin123</b></p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Username */}
              <div>
                <label htmlFor="adm-user" className="block text-sm mb-2" style={{ color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
                  Tên đăng nhập
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <UserCog className="w-4 h-4" style={{ color: errors.username ? "#DA251D" : "rgba(255,255,255,0.3)" }} />
                  </div>
                  <input
                    id="adm-user"
                    type="text"
                    placeholder="Tên đăng nhập admin"
                    value={username}
                    onChange={(e) => { setUsername(e.target.value); setErrors((p) => ({ ...p, username: "" })); setLoginFailed(false); }}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      ...inputCls(errors.username),
                      background: "rgba(255,255,255,0.05)",
                      color: "#fff",
                      border: "1px solid",
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#DA251D"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(218,37,29,0.15)"; }}
                    onBlur={(e) => { if (!errors.username) { e.currentTarget.style.borderColor = "#374151"; e.currentTarget.style.boxShadow = "none"; } }}
                  />
                </div>
                {errors.username && <p className="mt-1 text-xs" style={{ color: "#ff7070" }}>⚠ {errors.username}</p>}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="adm-pwd" className="block text-sm mb-2" style={{ color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
                  Mật khẩu
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <Lock className="w-4 h-4" style={{ color: errors.password ? "#DA251D" : "rgba(255,255,255,0.3)" }} />
                  </div>
                  <input
                    id="adm-pwd"
                    type={showPwd ? "text" : "password"}
                    placeholder="Mật khẩu quản trị"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: "" })); setLoginFailed(false); }}
                    className="w-full pl-10 pr-12 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      ...inputCls(errors.password),
                      background: "rgba(255,255,255,0.05)",
                      color: "#fff",
                      border: "1px solid",
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#DA251D"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(218,37,29,0.15)"; }}
                    onBlur={(e) => { if (!errors.password) { e.currentTarget.style.borderColor = "#374151"; e.currentTarget.style.boxShadow = "none"; } }}
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute inset-y-0 right-0 flex items-center pr-3.5 transition-colors" style={{ color: "rgba(255,255,255,0.3)" }} tabIndex={-1}>
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs" style={{ color: "#ff7070" }}>⚠ {errors.password}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl text-white text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-2"
                style={{
                  background: isLoading ? "rgba(218,37,29,0.5)" : "linear-gradient(135deg, #DA251D 0%, #b51d16 100%)",
                  boxShadow: isLoading ? "none" : "0 4px 20px rgba(218,37,29,0.4)",
                  fontWeight: 600,
                  cursor: isLoading ? "not-allowed" : "pointer",
                }}
              >
                {isLoading ? (
                  <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Đang xác thực...</>
                ) : (
                  <><ShieldCheck className="w-4 h-4" />Truy cập Admin Panel</>
                )}
              </button>
            </form>

            {/* Hint */}
            <div className="mt-6 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
                Demo: tên đăng nhập <span style={{ color: "rgba(255,255,255,0.6)" }}>admin</span> / mật khẩu <span style={{ color: "rgba(255,255,255,0.6)" }}>admin123</span>
              </p>
            </div>

            <p className="text-center text-xs mt-6" style={{ color: "rgba(255,255,255,0.2)" }}>
              © 2025 Học viện Công nghệ Bưu chính Viễn thông
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
