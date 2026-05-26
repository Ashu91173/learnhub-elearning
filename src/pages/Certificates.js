import React from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const Certificates = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;
  const userEmail = user?.email;
  const certificates = [
  {
    title: "Basic HTML",
    unlocked: localStorage.getItem(`certificate_Basic HTML_${userEmail}`),
  },
  {
    title: "CSS Mastery",
    unlocked: localStorage.getItem(`certificate_CSS Mastery_${userEmail}`),
  },
  {
    title: "JavaScript Advanced",
    unlocked: localStorage.getItem(`certificate_JavaScript Advanced_${userEmail}`),
  },
  {
    title: "React Basics",
    unlocked: localStorage.getItem(`certificate_React Basics_${userEmail}`),
  },
  {
    title: "React + Firebase Bootcamp",
    unlocked: localStorage.getItem(`certificate_React + Firebase Bootcamp_${userEmail}`),
  },
];

  const studentName = localStorage.getItem("studentName");
  const darkMode = localStorage.getItem("darkMode") === "true";

 return (
  <div
    style={{
      minHeight: "100vh",
      background: darkMode ? "#0f172a" : "#f8fafc",
      padding: "40px",
      color: darkMode ? "white" : "black",
    }}
  >
    <h1
      style={{
        textAlign: "center",
        marginBottom: "40px",
      }}
    >
      Certificates
    </h1>

    {certificates.filter(course => course.unlocked).length === 0 ? (

      <div
        style={{
          marginTop: "60px",
          textAlign: "center",
          padding: "50px",
          borderRadius: "20px",
          background: darkMode ? "#1e293b" : "white",
        }}
      >
        <h1 style={{ fontSize: "60px" }}>
          🔒
        </h1>

        <h2 style={{ color: "#f59e0b" }}>
          Certificates Locked
        </h2>

        <p>
          Complete courses and pass quizzes to unlock certificates.
        </p>
      </div>

    ) : (

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "25px",
        }}
      >
        {certificates.map(
          (course, index) =>
            course.unlocked && (
              <div
                key={index}
                style={{
                  background: darkMode ? "#1e293b" : "white",
                  padding: "30px",
                  borderRadius: "20px",
                  textAlign: "center",
                  boxShadow: "0 0 15px rgba(0,0,0,0.15)",
                }}
              >
                <h2
                  style={{
                    color: "#22c55e",
                    marginBottom: "15px",
                  }}
                >
                  {course.title}
                </h2>

                <p>
                  Certificate unlocked successfully
                </p>

                <button
  onClick={() =>
    navigate(`/certificate/${encodeURIComponent(course.title)}`)
  }
  style={{
    marginTop: "20px",
    padding: "12px 25px",
    border: "none",
    borderRadius: "10px",
    background: "#06b6d4",
    color: "white",
    cursor: "pointer",
  }}
>
  View Certificate
</button>
              </div>
            )
        )}
      </div>

    )}
  </div>
);
};

export default Certificates;