import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Truck, Eye, EyeOff } from "lucide-react";

import { bindClass } from "@utils/classnames";
import styles from "./LoginPage.module.css";
import useLoginPage from "./useLoginPage";

const c = bindClass(styles);

function LoginPage() {
  // Hooks
  const navigate = useNavigate();
  const { login, loading, error, setError } = useLoginPage();

  // State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    // setError("");

    if (!username || !password) {
      setError("Vui lòng nhập tên đăng nhập và mật khẩu");
      return;
    }

    await login(username, password);

    // setLoading(false);
  };

  return (
    <div className={c("wrapper")}>
      <div className={c("box")}>
        {/* logo */}
        <Link to="/" className={c("logo")}>
          <div className={c("logoIcon")}>
            <Truck />
          </div>
          <div>
            <h1>VN-CN Logistics</h1>
            <p>Hệ thống quản lý</p>
          </div>
        </Link>

        {/* card */}
        <div className={c("card")}>
          <h2>Đăng nhập</h2>
          <p className={c("desc")}>
            Nhập thông tin đăng nhập để truy cập hệ thống
          </p>

          <form onSubmit={handleLogin} className={c("form")}>
            <div className={c("field")}>
              <label>Tên đăng nhập</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tên đăng nhập"
                required
              />
            </div>

            <div className={c("field")}>
              <label>Mật khẩu</label>
              <div className={c("passwordBox")}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <p className={c("error")}>{error}</p>}

            <button className={c("submit")} disabled={loading}>
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          <div className={c("demo")}>
            <strong>Demo:</strong> admin/admin hoặc staff/staff
          </div>
        </div>

        <Link to="/" className={c("back")}>
          ← Quay về trang tra cứu
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;
