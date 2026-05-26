import React from "react";
import { useNavigate } from "react-router-dom";

const Courses = () => {
  const navigate = useNavigate();
  const darkMode = localStorage.getItem("darkMode") === "true";

  const courses = [
    {
      title: "Basic HTML",
      description: "Learn HTML from beginner to advanced.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },

    {
      title: "CSS Mastery",
      description: "Build responsive modern UI with Flexbox & Grid.",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    },

    {
      title: "JavaScript Advanced",
      description: "Master ES6+, async/await and modern JS.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    },

    {
      title: "React Basics",
      description: "Learn React with hooks and components.",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    },

    {
      title: "React + Firebase Bootcamp",
      description: "Build full stack apps using Firebase.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
  ];

  return (
    <div
      style={{
        background: darkMode ? "#0f172a" : "#f3f4f6",
        minHeight: "100vh",
        padding: "40px",
        color: darkMode ? "white" : "black",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          marginBottom: "40px",
        }}
      >
        All Courses
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "30px",
        }}
      >
        {courses.map((course, index) => (
          <div
            key={index}
            style={{
              background: darkMode ? "#1f2937" : "white",
              color: darkMode ? "white" : "black",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
              transition: "0.3s",
            }}
          >
            <img
              src={course.image}
              alt={course.title}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ 
              padding: "20px",
              background: darkMode ? "#1f2937" : "white",
              color: darkMode ? "white" : "black", }}>
              <h2>{course.title}</h2>

              <p
                style={{
                  color: darkMode ? "#cbd5e1" : "#4b5563",
                  marginBottom: "20px",
                }}
              >
                {course.description}
              </p>

              <button
                onClick={() => navigate(`/course/${index}`)}
                style={{
                  width: "100%",
                  padding: "14px",
                  border: "none",
                  borderRadius: "12px",
                  background:
                    "linear-gradient(90deg,#06b6d4,#3b82f6)",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Start Course
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;