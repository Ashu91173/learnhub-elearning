import React from "react";
import { useParams } from "react-router-dom";

const CourseDetails = () => {

  const { id } = useParams();

  return (
    <div style={{ padding: "40px", color: "white" }}>

      <h1>Course {id}</h1>

      <h2 style={{ marginTop:"30px" }}>
        Lesson Content
      </h2>

      <p>
        Welcome to this course. Start learning step by step.
      </p>

    </div>
  );
};

export default CourseDetails;