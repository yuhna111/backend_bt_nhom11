import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Eye, EyeOff, User, Lock, Mail, IdCard,
  GraduationCap, BookOpen, Award, ChevronRight,
  ShieldCheck,
} from "lucide-react";
import ptitLogo from "figma:asset/d24a1cc7a38aa106c3fbabdda2ff0ef87eeeab63.png";

type Mode = "login" | "register";

function FieldInput({
  id, label, type = "text", placeholder, value, onChange, error, icon: Icon,
  rightEl,
}: {
  id: string; label: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; error?: string;
  icon: React.ElementType; rightEl?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
          <Icon className="w-4 h-4" style={{ color: error ? "#DA251D" : "#9CA3AF" }} />
        </div>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all"
          style={{
            borderColor: error ? "#DA251D" : "#E5E7EB",
            boxShadow: error ? "0 0 0 3px rgba(218,37,29,0.08)" : "0 1px 3px rgba(0,0,0,0.04)",
          }}
          onFocus={(e) => {
            if (!error) {
              e.currentTarget.style.borderColor = "#DA251D";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(218,37,29,0.12)";
            }
          }}
          onBlur={(e) => {
            if (!error) {
              e.currentTarget.style.borderColor = "#E5E7EB";
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
            }
          }}
        />
        {rightEl && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">{rightEl}</div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-xs flex items-center gap-1" style={{ color: "#DA251D" }}>
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

export function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");

  // Login state
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginErrors, setLoginErrors] = useState({ username: "", password: "" });
  const [showLoginPwd, setShowLoginPwd] = useState(false);

  // Register state
  const [regForm, setRegForm] = useState({ name: "", email: "", studentId: "", password: "", confirm: "" });
  const [regErrors, setRegErrors] = useState({ name: "", email: "", studentId: "", password: "", confirm: "" });
  const [showRegPwd, setShowRegPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = { username: "", password: "" };
    let ok = true;
    if (!loginForm.username.trim()) { errs.username = "Vui lòng nhập tên đăng nhập hoặc mã sinh viên"; ok = false; }
    if (!loginForm.password.trim()) { errs.password = "Vui lòng nhập mật khẩu"; ok = false; }
    setLoginErrors(errs);
    if (!ok) return;
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify({ username: loginForm.username, name: "Nguyễn Văn An", studentId: "B21DCCN001" }));
      navigate("/");
    }, 900);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = { name: "", email: "", studentId: "", password: "", confirm: "" };
    let ok = true;
    if (!regForm.name.trim()) { errs.name = "Vui lòng nhập họ và tên"; ok = false; }
    if (!regForm.email.trim()) { errs.email = "Vui lòng nhập email"; ok = false; }
    else if (!validateEmail(regForm.email)) { errs.email = "Email không đúng định dạng"; ok = false; }
    if (!regForm.studentId.trim()) { errs.studentId = "Vui lòng nhập mã sinh viên"; ok = false; }
    if (!regForm.password.trim()) { errs.password = "Vui lòng nhập mật khẩu"; ok = false; }
    else if (regForm.password.length < 6) { errs.password = "Mật khẩu tối thiểu 6 ký tự"; ok = false; }
    if (!regForm.confirm.trim()) { errs.confirm = "Vui lòng xác nhận mật khẩu"; ok = false; }
    else if (regForm.confirm !== regForm.password) { errs.confirm = "Mật khẩu xác nhận không khớp"; ok = false; }
    setRegErrors(errs);
    if (!ok) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setRegSuccess(true);
      setTimeout(() => { setMode("login"); setRegSuccess(false); }, 2200);
    }, 900);
  };

  const leftFeatures = [
    { icon: BookOpen, text: "Thi trắc nghiệm trực tuyến" },
    { icon: GraduationCap, text: "Quản lý kết quả học tập" },
    { icon: Award, text: "Thống kê điểm số chi tiết" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT PANEL ── */}
      <div
        className="hidden lg:flex lg:w-[48%] xl:w-[52%] flex-col relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #DA251D 0%, #7a0c08 100%)" }}
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-20" style={{ background: "rgba(255,255,255,0.3)" }} />
        <div className="absolute top-1/3 -right-20 w-64 h-64 rounded-full opacity-10" style={{ background: "rgba(255,255,255,0.5)" }} />
        <div className="absolute -bottom-16 left-1/4 w-72 h-72 rounded-full opacity-15" style={{ background: "rgba(255,255,255,0.4)" }} />
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />
        <div className="relative z-10 flex flex-col h-full p-12 xl:p-14">
          <div className="flex items-center gap-4 mb-auto">
            <div className="bg-white rounded-2xl p-2.5 shadow-lg">
              <img src={ptitLogo} alt="PTIT Logo" className="w-12 h-12 object-contain" />
            </div>
            <div>
              <p className="text-white text-xs tracking-widest opacity-80 uppercase">Học viện Công nghệ Bưu chính Viễn thông</p>
              <p className="text-white opacity-50 text-xs">Posts and Telecommunications Institute of Technology</p>
            </div>
          </div>

          <div className="my-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white text-xs">Hệ thống đang hoạt động</span>
            </div>
            <h1 className="text-white mb-4" style={{ fontSize: "2.4rem", fontWeight: 700, lineHeight: 1.2 }}>
              Hệ thống thi<br />
              <span style={{ color: "#FFD700" }}>trắc nghiệm</span><br />
              trực tuyến
            </h1>
            <p className="text-white/70 mb-8 max-w-sm" style={{ lineHeight: 1.7 }}>
              Nền tảng kiểm tra và đánh giá năng lực sinh viên hiện đại, an toàn và tiện lợi của PTIT.
            </p>
            <div className="space-y-3">
              {leftFeatures.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/85 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-white/20">
            <p className="text-white/60 text-xs italic">"Trí tuệ là tài sản quý giá nhất của con người"</p>
            <p className="text-white/40 text-xs mt-1">— PTIT Online Exam System © 2025</p>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="w-full lg:w-[52%] xl:w-[48%] flex flex-col bg-gray-50 overflow-y-auto">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 p-5 bg-[#DA251D]">
          <div className="bg-white rounded-xl p-1.5">
            <img src={ptitLogo} alt="PTIT" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <p className="text-white text-sm" style={{ fontWeight: 600 }}>PTIT Online Exam</p>
            <p className="text-white/70 text-xs">Hệ thống thi trắc nghiệm trực tuyến</p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-10 lg:px-12">
          <div className="w-full max-w-md">
            {/* ── Tab toggle ── */}
            <div className="flex bg-gray-200 rounded-xl p-1 mb-8">
              {(["login", "register"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => { setMode(m); setIsLoading(false); setRegSuccess(false); }}
                  className="flex-1 py-2 rounded-lg text-sm transition-all"
                  style={{
                    background: mode === m ? "#DA251D" : "transparent",
                    color: mode === m ? "#fff" : "#6B7280",
                    fontWeight: mode === m ? 600 : 400,
                    boxShadow: mode === m ? "0 2px 8px rgba(218,37,29,0.3)" : "none",
                  }}
                >
                  {m === "login" ? "Đăng nhập" : "Đăng ký"}
                </button>
              ))}
            </div>

            {/* ── Admin link ── */}
            <div className="flex justify-end mb-4">
              <button
                type="button"
                onClick={() => navigate("/admin/login")}
                className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#DA251D] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Đăng nhập Admin
              </button>
            </div>

            {/* ─── LOGIN FORM ─── */}
            {mode === "login" && (
              <>
                <div className="mb-7">
                  <h2 className="mb-1" style={{ color: "#DA251D", fontSize: "1.6rem", fontWeight: 700 }}>Chào mừng trở lại!</h2>
                  <p className="text-gray-500 text-sm">Nhập thông tin tài khoản để tiếp tục</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4" noValidate>
                  <FieldInput
                    id="username" label="Tên đăng nhập / Mã sinh viên" placeholder="VD: B21DCCN001"
                    value={loginForm.username} onChange={(v) => setLoginForm((p) => ({ ...p, username: v }))}
                    error={loginErrors.username} icon={User}
                  />
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="pwd" className="block text-sm text-gray-700" style={{ fontWeight: 500 }}>Mật khẩu</label>
                      <a href="#" className="text-xs transition-colors hover:underline" style={{ color: "#DA251D" }}>Quên mật khẩu?</a>
                    </div>
                    <FieldInput
                      id="pwd" label="" type={showLoginPwd ? "text" : "password"} placeholder="Nhập mật khẩu"
                      value={loginForm.password} onChange={(v) => setLoginForm((p) => ({ ...p, password: v }))}
                      error={loginErrors.password} icon={Lock}
                      rightEl={
                        <button type="button" onClick={() => setShowLoginPwd(!showLoginPwd)} className="text-gray-400 hover:text-gray-600" tabIndex={-1}>
                          {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      }
                    />
                  </div>
                  <button
                    type="submit" disabled={isLoading}
                    className="w-full py-3 rounded-xl text-white text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-2"
                    style={{
                      background: isLoading ? "#e87772" : "linear-gradient(135deg, #DA251D 0%, #b51d16 100%)",
                      boxShadow: "0 4px 14px rgba(218,37,29,0.3)",
                      fontWeight: 600, cursor: isLoading ? "not-allowed" : "pointer",
                    }}
                  >
                    {isLoading ? (
                      <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Đang đăng nhập...</>
                    ) : (<>Đăng nhập <ChevronRight className="w-4 h-4" /></>)}
                  </button>
                </form>
                <p className="text-center mt-5 text-sm text-gray-500">
                  Chưa có tài khoản?{" "}
                  <button type="button" onClick={() => setMode("register")} className="font-semibold hover:underline" style={{ color: "#DA251D" }}>Đăng ký ngay</button>
                </p>
              </>
            )}

            {/* ─── REGISTER FORM ─── */}
            {mode === "register" && (
              <>
                <div className="mb-7">
                  <h2 className="mb-1" style={{ color: "#DA251D", fontSize: "1.6rem", fontWeight: 700 }}>Tạo tài khoản mới</h2>
                  <p className="text-gray-500 text-sm">Điền đầy đủ thông tin để đăng ký</p>
                </div>

                {regSuccess ? (
                  <div className="flex flex-col items-center justify-center py-10 gap-4">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-gray-700" style={{ fontWeight: 600 }}>Đăng ký thành công!</p>
                    <p className="text-sm text-gray-500 text-center">Tài khoản của bạn đã được tạo. Đang chuyển đến trang đăng nhập...</p>
                  </div>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-3.5" noValidate>
                    <FieldInput
                      id="reg-name" label="Họ và tên" placeholder="Nguyễn Văn A"
                      value={regForm.name} onChange={(v) => setRegForm((p) => ({ ...p, name: v }))}
                      error={regErrors.name} icon={User}
                    />
                    <FieldInput
                      id="reg-email" label="Email" type="email" placeholder="example@ptit.edu.vn"
                      value={regForm.email} onChange={(v) => setRegForm((p) => ({ ...p, email: v }))}
                      error={regErrors.email} icon={Mail}
                    />
                    <FieldInput
                      id="reg-studentid" label="Mã sinh viên" placeholder="VD: B21DCCN001"
                      value={regForm.studentId} onChange={(v) => setRegForm((p) => ({ ...p, studentId: v }))}
                      error={regErrors.studentId} icon={IdCard}
                    />
                    <div>
                      <label htmlFor="reg-pwd" className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>Mật khẩu</label>
                      <FieldInput
                        id="reg-pwd" label="" type={showRegPwd ? "text" : "password"} placeholder="Tối thiểu 6 ký tự"
                        value={regForm.password} onChange={(v) => setRegForm((p) => ({ ...p, password: v }))}
                        error={regErrors.password} icon={Lock}
                        rightEl={
                          <button type="button" onClick={() => setShowRegPwd(!showRegPwd)} className="text-gray-400 hover:text-gray-600" tabIndex={-1}>
                            {showRegPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-confirm" className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>Xác nhận mật khẩu</label>
                      <FieldInput
                        id="reg-confirm" label="" type={showConfirmPwd ? "text" : "password"} placeholder="Nhập lại mật khẩu"
                        value={regForm.confirm} onChange={(v) => setRegForm((p) => ({ ...p, confirm: v }))}
                        error={regErrors.confirm} icon={Lock}
                        rightEl={
                          <button type="button" onClick={() => setShowConfirmPwd(!showConfirmPwd)} className="text-gray-400 hover:text-gray-600" tabIndex={-1}>
                            {showConfirmPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        }
                      />
                    </div>
                    <button
                      type="submit" disabled={isLoading}
                      className="w-full py-3 rounded-xl text-white text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-1"
                      style={{
                        background: isLoading ? "#e87772" : "linear-gradient(135deg, #DA251D 0%, #b51d16 100%)",
                        boxShadow: "0 4px 14px rgba(218,37,29,0.3)",
                        fontWeight: 600, cursor: isLoading ? "not-allowed" : "pointer",
                      }}
                    >
                      {isLoading ? (
                        <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Đang đăng ký...</>
                      ) : (<>Đăng ký tài khoản <ChevronRight className="w-4 h-4" /></>)}
                    </button>
                  </form>
                )}
                <p className="text-center mt-5 text-sm text-gray-500">
                  Đã có tài khoản?{" "}
                  <button type="button" onClick={() => setMode("login")} className="font-semibold hover:underline" style={{ color: "#DA251D" }}>Đăng nhập ngay</button>
                </p>
              </>
            )}

            <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-100">
              <p className="text-xs text-gray-600 text-center">
                Gặp sự cố?{" "}
                <a href="#" className="font-medium" style={{ color: "#DA251D" }}>Liên hệ hỗ trợ</a>{" "}hoặc gọi{" "}
                <span className="font-medium text-gray-700">024.3756.2186</span>
              </p>
            </div>
            <p className="text-center text-xs text-gray-400 mt-5">© 2025 Học viện Công nghệ Bưu chính Viễn thông</p>
          </div>
        </div>
      </div>
    </div>
  );
}
