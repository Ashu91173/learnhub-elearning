import { useState, useEffect } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import courses from "./Courses";
import Sidebar from "../components/Sidebar";
import Certificates from "./Certificates";
import { auth } from "../firebase";

function Dashboard() {
    const [activePage, setActivePage] = useState("dashboard");
    const studentName = localStorage.getItem("studentName") || "student";
    const darkMode = localStorage.getItem("darkMode") === "true";
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const user = auth.currentUser;
    const userName = user?.displayName || "Student";


     const courses = [
    {
      id: 0,
      title: "Basic HTML",
      description: "Learn HTML from beginner to advanced.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },

    {
      id: 1,
      title: "CSS Mastery",
      description: "Build responsive modern UI with Flexbox & Grid.",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    },

    {
      id: 2,
      title: "JavaScript Advanced",
      description: "Master ES6+, async/await and modern JS.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    },

    {
      id: 3,
      title: "React Basics",
      description: "Learn React with hooks and components.",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    },

    {
      id: 4,
      title: "React + Firebase Bootcamp",
      description: "Build full stack apps using Firebase.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
  ];

        const filteredCourses = courses.filter((course) =>
course.title.toLowerCase().includes(search.toLowerCase())
);

const completedCourses = courses.filter(
  (course, index) =>
    localStorage.getItem(`completed-${index}`) === "true"
).length;

const certificates = completedCourses;

const learningHours = completedCourses * 12;

 return (
  <div className={darkMode ? "dark-dashboard" : "light-dashboard"}
  >
 <Sidebar />

    {/* Main Content */}
    <div
      style={{
        flex: 1,
        padding: "40px",
        overflowY: "auto",
        background: darkMode ? "#0f172a" : "#f3f4f6",
        minHeight: "100vh",
        color: darkMode ? "white" : "black",
        marginLeft: "0px",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          marginBottom: "10px",
          fontWeight: "700",
          color: darkMode ? "white" : "#111827",
        }}
      >
        Welcome Back, {userName} 👋
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px",
          fontSize: "18px",
        }}
      >
        Continue your learning journey today.
      </p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "390px",
          padding: "15px",
          borderRadius: "12px",
          border: "none",
          outline: "none",
          marginBottom: "40px",
          fontSize: "16px",
          background: darkMode ? "#1e293b" : "#e2e8f0",
          color: darkMode ? "white" : "black",

        }}
      />

      <div
  style={{
    display: "grid",
    gridTemplateColumns: window.innerWidth < 900 ?
    "1fr"
    : "repeat(4, 1fr)",
    gap: "20px",
    marginTop: "35px",
  }}
>
  {[
    {
      title: "Total Courses",
      value: "5",
      color: "#3b82f6",
    },
    {
      title: "Completed",
      value: completedCourses,
      color: "#22c55e",
    },
    {
      title: "Certificates",
      value: certificates,
      color: "#f59e0b",
    },
    {
      title: "Learning Hours",
      value: `${learningHours}h`,
      color: "#ec4899",
    },
  ].map((card, index) => (
    <div
      key={index}
      style={{
        background: darkMode ? "#1e293b" : "white",
        borderRadius: "20px",
        padding: "25px",
        color: "white",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
      }}
    >
      <h3
        style={{
          color: "#94a3b8",
          marginBottom: "10px",
        }}
      >
        {card.title}
      </h3>

      <h1
        style={{
          color: card.color,
          fontSize: "40px",
          margin: 0,
        }}
      >
        {card.value}
      </h1>
    </div>
  ))}
</div>

      <h2
        style={{
          marginBottom: "25px",
          fontSize: "34px",
        }}
      >
        Popular Courses
      </h2>

      {/* Courses */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "30px",
        }}
      >
          {filteredCourses.map((course) => (
      <div
        key={course.id}
        style={{
          background: darkMode ? "#1f2937" : "#ffffff",
          borderRadius: "20px",
          overflow: "hidden",
          padding: "20px",
          color: darkMode ? "white" : "black",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          transition: "0.3s",
          cursor: "Pointer",
        }}

        onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
          }}

          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0px)";
          }}
      >
        <img
          src={course.image}
          alt={course.title}
          style={{
            width: "100%",
            height: "160px",
            objectFit: "cover",
            borderRadius: "12px",
          }}
        />

        <h3 style={{ marginTop: "15px" }}>
          {course.title}
        </h3>

        <p style={{ color: "#9ca3af" }}>
          Progress: {course.progress}%
        </p>

        <div
          style={{
            width: "100%",
            height: "8px",
            background: "#374151",
            borderRadius: "10px",
            marginTop: "10px",
          }}
        >
          <div
            style={{
              width: `${course.progress}%`,
              height: "100%",
              background: "#22c55e",
              borderRadius: "10px",
            }}
          />
        </div>

        <button
          onClick={() => navigate(`/course/${course.id}`)}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            background: "#38bdf8",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Continue Learning
        </button>
      </div>
    ))}
  </div>
</div>
  </div>
);

  {activePage === "certificates" && (
    <Certificates Page/>
  )}

  {activePage === "profile" && (
    <h1>Profile Page</h1>
  )}

  {activePage === "settings" && (
    <h1>Settings Page</h1>
  )}

};


export default Dashboard;