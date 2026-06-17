import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

function AdminDashboard() {
  const [courseName, setCourseName] = useState("");
  const addCourse = async () => {
  try {
    await addDoc(collection(db, "courses"), {
      title: courseName,
    });

    alert("Course Added Successfully");
    setCourseName("");
  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div style={{ padding: "30px" }}>
     <h1>Admin Dashboard</h1>

<input
  type="text"
  placeholder="Enter Course Name"
  value={courseName}
  onChange={(e) => setCourseName(e.target.value)}
/>

<button onClick={addCourse}>
  Add Course
</button>

  <div style={{
    background: "#1e293b",
    color: "white",
    padding: "20px",
    borderRadius: "10px"
  }}>
    <h2>Total Courses</h2>
    <h1>5</h1>
  </div>

  <div style={{
    background: "#1e293b",
    color: "white",
    padding: "20px",
    borderRadius: "10px"
  }}>
    <h2>Total Users</h2>
    <h1>10</h1>
  </div>

  <div style={{
    background: "#1e293b",
    color: "white",
    padding: "20px",
    borderRadius: "10px"
  }}>
    <h2>Certificates</h2>
    <h1>3</h1>
  </div>

</div>
  );
};

export default AdminDashboard;