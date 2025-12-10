import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import anhlogo1 from "./assets/images/login.png";
import "./assets/css/Login.css";
import { supabase } from "./supabaseClient";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert("❌ Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    setLoading(true);
    try {
      // Query user by username. Removed `tbl_roles(role_name)` which
      // caused 400 Bad Request when the relationship doesn't exist.
      const { data: userDataArray, error } = await supabase
        .from("tbl_user")
        .select("id,username,password_hash,fullname,email")
        .eq("username", username);

      if (error) {
        console.error("Supabase select error:", error);
        alert("⚠️ Lỗi khi truy vấn dữ liệu người dùng. Xem console.");
        setLoading(false);
        return;
      }

      let userData = null;

      if (!userDataArray || userDataArray.length === 0) {
        // If no user matched the username, try matching an email (user may have entered their email)
        const { data: emailMatch, error: emailError } = await supabase
          .from("tbl_user")
          .select("id,username,password_hash,fullname,email")
          .eq("email", username);

        if (emailError) {
          console.error("Supabase email lookup error:", emailError);
          alert("⚠️ Lỗi khi truy vấn dữ liệu người dùng. Xem console.");
          setLoading(false);
          return;
        }

        if (!emailMatch || emailMatch.length === 0) {
          alert("❌ Tên đăng nhập không tồn tại!");
          setLoading(false);
          return;
        }

        userData = emailMatch[0];
      } else {
        // Use the first matched user (should be unique on username)
        userData = userDataArray[0];
      }

      const sha256 = async (text) => {
        const buf = await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(text)
        );
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      };

      const hashInput = await sha256(password);

      if (hashInput !== userData.password_hash) {
        alert("❌ Mật khẩu không đúng!");
        setLoading(false);
        return;
      }

      const role = userData.tbl_roles?.role_name || "user";

      localStorage.setItem(
        "user",
        JSON.stringify({
          id: userData.id,
          username: userData.username,
          fullname: userData.fullname,
          role,
        })
      );

      alert(`✅ Đăng nhập thành công! Xin chào ${userData.fullname}`);
      navigate("/");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("⚠️ Lỗi hệ thống khi đăng nhập!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card shadow">
        <img src={anhlogo1} alt="Logo" className="login-logo" />

        <h2 className="login-title">Đăng nhập</h2>
        <p className="login-subtitle">Nhập thông tin tài khoản của bạn</p>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Tên đăng nhập</label>
            <input
              type="text"
              placeholder="Nhập tên đăng nhập..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              placeholder="Nhập mật khẩu..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "⏳ Đang xử lý..." : "Đăng nhập"}
          </button>
        </form>

        <p className="register-link">
          Bạn chưa có tài khoản? <a href="/signup">Tạo tài khoản mới</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
