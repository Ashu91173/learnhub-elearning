import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

const Notes = () => {
    const { id } = useParams();
    //const decodeId = decodeURIComponent(id);
    const [notes, setNotes] = useState([]);
    const filteredNotes = notes.filter((note) => note.title === id);
    const darkMode = localStorage.getItem("darkMode") === "true";
  
  useEffect(() => {
    const fetchNotes = async () => {
      const querySnapshot = await getDocs(
        collection(db, "courses")
      );

      const notesData = querySnapshot.docs.map(
        (doc) => ({
          id: doc.id,
          ...doc.data(),
        })
      );

      setNotes(notesData);
    };

    fetchNotes();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#111827" : "#ffffff",
        padding: "40px",
        color: darkMode ? "white" : "black",
      }}
    >

      {filteredNotes.length > 0 ? (
        filteredNotes.map((note, index) => (
        <div
          key={index}>

          <h1 style={{
            fontSize: "40px",
            fontWeight: "bold",
            marginBottom: "25px",
          }}
          >
            {note.title}
            </h1>

            <p style={{
                whiteSpace: "pre-line",
                fontSize: "20px",
                lineHeight: "1.8",
            }}
            >
                {note.content}
          </p>

        </div>
      ))
    ):(
        <h2>No Notes Found</h2>
    )}
    </div>
  );
};

export default Notes;