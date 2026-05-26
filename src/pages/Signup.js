import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, sendEmailVerification, } from "firebase/auth";
import { auth } from "../firebase";
import { updateProfile } from "firebase/auth";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
  try {
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {displayName: name,});

    await sendEmailVerification(
      userCredential.user
    );

    alert(
      "Verification email sent. Please verify your email."
    );

  } catch (error) {
    alert(error.message);
  };
    navigate("/login");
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
      }}
    >
      <div
        style={{
          width: "420px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
          borderRadius: "28px",
          padding: "45px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Create Account 🚀
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={handleSignup}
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
            marginTop: "10px",
          }}
        >
          Create Account
        </button>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          Already have an account?{" "}

          <span
            onClick={() => navigate("/")}
            style={{
              color: "#06b6d4",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "16px",
  borderRadius: "14px",
  border: "none",
  outline: "none",
  background: "rgba(255,255,255,0.08)",
  color: "white",
  fontSize: "15px",
  marginBottom: "18px",
};

export default Signup;