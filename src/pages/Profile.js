import React, { useState } from "react";
import { auth } from "../firebase";

const darkMode = localStorage.getItem("darkMode") === "true";

const Profile = () => {
  const [image, setImage] = useState(
    localStorage.getItem("profilePic") ||
      ""
  );

const user = auth.currentUser;
const userName = user?.displayName || "Student";

const userEmail = user?.email || "No Email";

  const enrolledCourses = 5;

  const certificates =
    localStorage.getItem("certificateUnlocked")
      ? 1
      : 0;

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result);

        localStorage.setItem(
          "profilePic",
          reader.result
        );
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#1f2937" : "#ffffff",
        color: darkMode ? "white" : "black",
        padding: "40px",
      }}
    >
      <h1>👤 My Profile</h1>
          
          <div
  style={{
    background: darkMode ? "#1e293b" : "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    minHeight: "100vh",
  }}
>
  <img
    src={
      image ||
      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    }
    alt="profile"
    style={{
      width: "140px",
      height: "140px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "3px solid #7c3aed",
      marginBottom: "15px",
    }}
  />

  <button
    onClick={() => {
      setImage("");
      localStorage.removeItem("profilePic");
    }}
    style={{
      padding: "8px 16px",
      border: "none",
      borderRadius: "8px",
      background: "#ff4d4f",
      color: "white",
      cursor: "pointer",
      marginBottom: "15px",
    }}
  >
    Remove Image
  </button>

  <input
    type="file"
    onChange={handleImage}
    style={{ marginBottom: "20px" }}
  />

  <h1>{userName}</h1>

  <p>Email: {userEmail}</p>

  <p>Courses Enrolled: {enrolledCourses}</p>

  <p>Certificates Earned: {certificates}</p>
</div>
    </div>
  );
};

export default Profile;