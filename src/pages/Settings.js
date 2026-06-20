import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

function Settings() {
  const navigate = useNavigate();
  const user = auth.currentUser;
const userName = user?.displayName || "Student";

const userEmail = user?.email || "No Email";

  const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");

  //const toggleDarkMode = () => {
    //localStorage.setItem("darkMode", ! darkMode);
    //setDarkMode(!darkMode);
    //window.location.reload();
  

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
    navigate("/");
    }
  };

  const handleClearProgress = () => {
    localStorage.removeItem("completedLessons");
    localStorage.removeItem("quizScore");

    alert("Progress Cleared");
  };

  const handleDeleteAccount = () => {
    localStorage.clear();

    alert("Account Deleted");

    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ?
          "linear-gradient(135deg,#0f172a,#111827,#1e293b)":
           "linear-gradient(135deg,#f8fafc,#e2e8f0,#cbd5e1)",
        padding: "40px",
        color: darkMode ? "white" : "#0f172a" ,
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          marginBottom: "10px",
        }}
      >
        ⚙️ Settings
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "35px",
        }}
      >
        Manage your account preferences
      </p>

      <div
        style={{
          background: darkMode ? "#1f2937" : "#ffffff",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "25px",
        }}
      >
        <h2>👤 Account Info</h2>

        <p style={{ marginTop: "15px" }}>
          <strong>Name:</strong> {userName}
        </p>

        <p>
          <strong>Email:</strong> {userEmail}
        </p>
      </div>

      <div
        style={{
          background: darkMode ? "#1f2937" : "#ffffff",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "25px",
        }}
      >
        <h2>🎨 Appearance</h2>

        <button
          onClick={() => {const newMode = !darkMode;

            setDarkMode(newMode);

            localStorage.setItem("darkMode", newMode)
            window.location.reload();
          }}
          style={{
            marginTop: "20px",
            padding: "14px 24px",
            border: "none",
            borderRadius: "12px",
            background: "#06b6d4",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {darkMode ? "Disable Dark Mode" : "Enable Dark Mode"}
        </button>
      </div>

      <div
        style={{
          background: darkMode ? "#1e293b" : "#f8fafc",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "25px",
        }}
      >
        <h2>📚 Learning Settings</h2>

        <button
          onClick={handleClearProgress}
          style={{
            marginTop: "20px",
            padding: "14px 24px",
            border: "none",
            borderRadius: "12px",
            background: "#f59e0b",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            marginRight: "15px",
          }}
        >
          Clear Progress
        </button>
      </div>

      <div
        style={{
          background: darkMode ? "#1e293b" : "#f8fafc",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <h2>🔒 Security</h2>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "20px",
            padding: "14px 24px",
            border: "none",
            borderRadius: "12px",
            background: "#3b82f6",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            marginRight: "15px",
          }}
        >
          Logout
        </button>

        <button
          onClick={handleDeleteAccount}
          style={{
            marginTop: "20px",
            padding: "14px 24px",
            border: "none",
            borderRadius: "12px",
            background: "#ef4444",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}

export default Settings;