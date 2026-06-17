import React from "react";
import { useParams } from "react-router-dom";

const CertificatePage = () => {
  const { title } = useParams();

  const studentName =
    localStorage.getItem("studentName") || "Student";

  return (
    <div
  style={{
    background: "#fdfbf5",
    minHeight: "95vh",
    padding: "10px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Times New Roman', serif",
    overflow: "hidden",
    boxSizing: "border-box",
  }}
>
  <div
    style={{
      width: "70%",
      maxWidth: "100%",
      minHeight: "90vh",
      background: "#fffdf8",
      border: "12px solid #c9a227",
      borderRadius: "12px",
      padding: "10px",
      position: "relative",
      boxShadow: "0 0 40px rgba(0,0,0,0.2)",
      textAlign: "center",
      boxSizing: "border-box",
    }}
  >
    {/* Top Title */}
    <h1
      style={{
        fontSize: "50px",
        color: "#0b2c5f",
        marginBottom: "0px",
        letterSpacing: "4px",
        fontWeight: "bold",
      }}
    >
      CERTIFICATE
    </h1>

    <h2
      style={{
        fontSize: "35px",
        color: "#444",
        marginTop: "10px",
        letterSpacing: "3px",
      }}
    >
      OF COMPLETION
    </h2>

    {/* Text */}
    <p
      style={{
        marginTop: "40px",
        fontSize: "32px",
        color: "#444",
      }}
    >
      This certificate is proudly presented to
    </p>

    {/* Student Name */}
    <h1
      style={{
        fontSize: "36px",
        color: "#b8860b",
        margin: "30px 0",
        fontFamily: "cursive",
        fontWeight: "normal",
      }}
    >
      {studentName}
    </h1>

    {/* Course Completion */}
    <p
      style={{
        fontSize: "32px",
        color: "#444",
        marginTop: "40px",
      }}
    >
      for successfully completing the course
    </p>

    {/* Course Name */}
    <h2
      style={{
        fontSize: "40px",
        color: "#0f9d58",
        marginTop: "30px",
        fontWeight: "bold",
      }}
    >
      {title}
    </h2>

    {/* Gold Seal */}
    <div
      style={{
        width: "140px",
        height: "140px",
        background: "gold",
        borderRadius: "50%",
        margin: "50px auto",
        boxShadow: "0 0 20px rgba(0,0,0,0.3)",
        border: "8px solid #d4af37",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "60px",
      }}
    >
      ⭐
    </div>

    {/* Bottom Section */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "40px",
        alignItems: "center",
      }}
    >
      {/* Left Signature */}
      <div>
        <h2
          style={{
            fontFamily: "cursive",
            fontSize: "40px",
            marginBottom: "5px",
            color: "#111",
          }}
        >
            Raj Singh
        </h2>

        <div
          style={{
            width: "250px",
            height: "2px",
            background: "#000",
            marginBottom: "10px",
          }}
        ></div>

        <p style={{ fontSize: "24px", margin: 0, color: "#111", fontWeight: "bold" }}>
          Course Instructor
        </p>
      </div>

      {/* Right Signature */}
      <div>
        <h2
          style={{
            fontFamily: "cursive",
            fontSize: "40px",
            marginBottom: "5px",
            color: "#111",
          }}
        >
            Shyam Singh
        </h2>

        <div
          style={{
            width: "250px",
            height: "2px",
            background: "#000",
            marginBottom: "10px",
          }}
        ></div>

        <p style={{ fontSize: "24px", margin: 0, color: "#111", fontWeight: "bold"}}>
          Academic Head
        </p>
      </div>
    </div>

    {/* Footer */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "60px",
        fontSize: "24px",
        color: "#333",
      }}
    >
      <p>
        Certificate ID: CERT-
        {Math.floor(Math.random() * 999999)}
      </p>

      <p>
        Completion Date:{" "}
        {new Date().toLocaleDateString()}
      </p>
    </div>
  </div>
</div>
  );
};

export default CertificatePage;