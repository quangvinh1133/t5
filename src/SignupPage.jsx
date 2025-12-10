import React, { useState } from "react";
import { useNavigate, useNavigate as useLink } from "react-router-dom";
import anhlogo1 from "./assets/images/login.png";
import "./assets/css/Login.css";
import { supabase } from "./supabaseClient";

const SignupPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [fullname, setFullname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !username.trim() ||
      !email.trim() ||
      !fullname.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      alert("❌ Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (password !== confirmPassword) {
      alert("❌ Mật khẩu xác nhận không khớp!");
      return;
    }

    if (password.length < 6) {
      alert("❌ Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    if (!email.includes("@")) {
      alert("❌ Email không hợp lệ!");
      return;
    }

    setLoading(true);
    try {
      // Check if username already exists
      const { data: existingUser, error: userCheckError } = await supabase
        .from("tbl_user")
        .select("id")
        .eq("username", username);

      if (userCheckError) {
        console.error("❌ Username check error:", userCheckError);
      }

      if (existingUser && existingUser.length > 0) {
        alert("❌ Tên đăng nhập đã được sử dụng!");
        setLoading(false);
        return;
      }

      // Check if email already exists
      const { data: existingEmail, error: emailCheckError } = await supabase
        .from("tbl_user")
        .select("id")
        .eq("email", email);

      if (emailCheckError) {
        console.error("❌ Email check error:", emailCheckError);
      }

      if (existingEmail && existingEmail.length > 0) {
        alert("❌ Email đã được sử dụng!");
        setLoading(false);
        return;
      }

      // Hash password using SHA-256
      const sha256 = async (text) => {
        const buf = await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(text)
        );
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      };

      const passwordHash = await sha256(password);
      console.log("✅ Password hashed successfully");

      // Insert new user into Supabase
      const { data: newUser, error: insertError } = await supabase
        .from("tbl_user")
        .insert([
          {
            username,
            email,
            fullname,
            password_hash: passwordHash,
          },
        ])
        .select();

      if (insertError) {
        console.error("❌ Insert error:", insertError);
        alert(`❌ Lỗi khi tạo tài khoản: ${insertError.message}`);
        setLoading(false);
        return;
      }

      console.log("✅ User created successfully:", newUser);
      alert("✅ Đăng kí thành công! Vui lòng đăng nhập.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("⚠️ Lỗi hệ thống khi đăng kí!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card shadow">
        <img src={anhlogo1} alt="Logo" className="login-logo" />

        <h2 className="login-title">Đăng kí tài khoản</h2>
        <p className="login-subtitle">Tạo tài khoản để bắt đầu mua sắm</p>

        <form onSubmit={handleSignup} className="login-form">
          <div className="form-group">
            <label>Tên đầy đủ</label>
            <input
              type="text"
              placeholder="Nhập tên đầy đủ..."
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Nhập email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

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
              placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Xác nhận mật khẩu</label>
            <input
              type="password"
              placeholder="Nhập lại mật khẩu..."
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "⏳ Đang xử lý..." : "Đăng kí"}
          </button>
        </form>

        <p className="register-link">
          Đã có tài khoản? <a href="/login">Đăng nhập</a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
