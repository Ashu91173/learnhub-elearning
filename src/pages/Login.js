import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleForgotPassword = async () => {

  if (!email) {
    alert("Enter your email first");
    return;
  }

  try {

    await sendPasswordResetEmail(
      auth,
      email
    );

    alert(
      "Password reset email sent"
    );

  } catch (error) {
    alert(error.message);
  }
  };

  const handleLogin = async () => {
  try {
    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      await userCredential.user.reload();

    if (
      auth.currentUser.emailVerified
    ) {
      alert(
        "Login successful"
      );

      if (userCredential.user.email ==="ashishbisht91056@gmail.com") {
        navigate("/admin");
      } else {
      navigate("/dashboard");
      }
    } else {
      alert("Please verify your email first");
    }


  } catch (error) {
    alert(error.message);
  }

  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #0f172a, #111827, #1e293b)",
        fontFamily: "Arial",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "#06b6d4",
          filter: "blur(150px)",
          top: "-100px",
          left: "-100px",
          opacity: 0.4,
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "#8b5cf6",
          filter: "blur(150px)",
          bottom: "-100px",
          right: "-100px",
          opacity: 0.4,
        }}
      ></div>

      <div
        style={{
          width: "420px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "28px",
          padding: "45px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
          zIndex: 2,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <h1
            style={{
              color: "white",
              fontSize: "38px",
              marginBottom: "10px",
              fontWeight: "700",
            }}
          >
            Welcome Back 👋
          </h1>

          <p
            style={{
              color: "#cbd5e1",
              fontSize: "15px",
            }}
          >
            Login to continue your learning journey
          </p>
        </div>

        <div style={{ marginBottom: "22px" }}>
          <label
            style={{
              color: "#e2e8f0",
              fontSize: "14px",
              display: "block",
              marginBottom: "8px",
            }}
          >
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "14px",
              border: "none",
              outline: "none",
              background: "rgba(255,255,255,0.08)",
              color: "white",
              fontSize: "15px",
            }}
          />
        </div>

        <div style={{ marginBottom: "30px" }}>
          <label
            style={{
              color: "#e2e8f0",
              fontSize: "14px",
              display: "block",
              marginBottom: "8px",
            }}
          >
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "14px",
              border: "none",
              outline: "none",
              background: "rgba(255,255,255,0.08)",
              color: "white",
              fontSize: "15px",
            }}
          />
        </div>

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "16px",
            border: "none",
            borderRadius: "14px",
            background: "linear-gradient(90deg,#06b6d4,#3b82f6)",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 5px 20px rgba(6,182,212,0.4)",
          }}
        >
          Login
        </button>
        <p
  onClick={handleForgotPassword}
  style={{
    marginTop: "20px",
    cursor: "pointer",
    color: "#22d3ee",
    textAlign: "center",
  }}
>
  Forgot Password?
</p>

        <p
  style={{
    color: "#94a3b8",
    textAlign: "center",
    marginTop: "25px",
    fontSize: "14px",
  }}
>
  New student?{" "}

  <span
    onClick={() => navigate("/signup")}
    style={{
      color: "#06b6d4",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Create your account
  </span>
</p>
      </div>
    </div>
  );
}

export default Login;