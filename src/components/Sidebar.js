import React from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Sidebar() {
    const darkMode = localStorage.getItem("darkMode") === "true";
  const navigate = useNavigate();

  const buttonStyle = {
    width: "100%",
    padding: "16px",
    marginBottom: "18px",
    border: "none",
    transition: "0.3s",
    borderRadius: "14px",
    background: darkMode ? "#1f2937" : "#ffffff",
    color: darkMode ? "white" : "black",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        width: "260px",
        background: darkMode ? "#111827" : "#f3f4f6",
        height: "100vh",
        padding: "25px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <h1
        style={{
          color: "#38bdf8",
          marginBottom: "40px",
          fontSize: "32px",
        }}
      >
        E-Learning
      </h1>

      <button
        style={buttonStyle}
        onClick={() => navigate("/dashboard")}
       onMouseEnter={(e)=> (e.target.style.transform = "scale(1.05)")}

       onMouseLeave={(e) => (e.target.style.transform= "scale(1)")}
      >
        Dashboard
      </button>

      <button
        style={buttonStyle}
        onClick={() => navigate("/courses")}
        onMouseEnter={(e)=> (e.target.style.transform = "scale(1.05)")}

       onMouseLeave={(e) => (e.target.style.transform= "scale(1)")}
      >
        Courses
      </button>

      <button
        style={buttonStyle}
        onClick={() => navigate("/certificates")}
        onMouseEnter={(e)=> (e.target.style.transform = "scale(1.05)")}

       onMouseLeave={(e) => (e.target.style.transform= "scale(1)")}
        
      >
        Certificates
      </button>

      <button
        style={buttonStyle}
        onClick={() => navigate("/profile")}
        onMouseEnter={(e)=> (e.target.style.transform = "scale(1.05)")}

       onMouseLeave={(e) => (e.target.style.transform= "scale(1)")}
      >
        Profile
      </button>

      <button
        style={buttonStyle}
        onClick={() => navigate("/settings")}
        onMouseEnter={(e)=> (e.target.style.transform = "scale(1.05)")}

       onMouseLeave={(e) => (e.target.style.transform= "scale(1)")}
      >
        Settings
      </button>

      {auth.currentUser?.email === "ashishbisht91056@gmail.com" && (
      <button onClick={() => navigate("/admin")}>
        Admin Panel
      </button>
      )}
    </div>
  );
}

export default Sidebar;