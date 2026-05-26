import React from "react";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const CoursePage = () => {
  const { id } = useParams();
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);
  const darkMode = localStorage.getItem("darkMode") === "true";
  const userEmail = auth.currentUser?.email;
  const navigate = useNavigate();


 const courses = [

  // HTML BASICS
  {
    id: 0,
    title: "Basic HTML",

    videoUrl:
      "https://www.youtube.com/embed/pQN-pnXPaVg",

    quiz: [

      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyperlinks Text Mark",
          "Home Tool Markup"
        ],
        answer: "Hyper Text Markup Language"
      },

      {
        question: "Which tag creates paragraph?",
        options: ["<p>", "<h1>", "<div>", "<span>"],
        answer: "<p>"
      },

      {
        question: "Which tag inserts image?",
        options: ["<img>", "<image>", "<pic>", "<src>"],
        answer: "<img>"
      },

      {
        question: "HTML is used for?",
        options: [
          "Styling",
          "Structure",
          "Database",
          "Backend"
        ],
        answer: "Structure"
      },

      {
        question: "Which tag creates link?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: "<a>"
      },

      {
        question: "Which tag creates heading?",
        options: ["<h1>", "<head>", "<p>", "<title>"],
        answer: "<h1>"
      },

      {
        question: "Which tag creates line break?",
        options: ["<br>", "<break>", "<lb>", "<line>"],
        answer: "<br>"
      },

      {
        question: "Which attribute specifies image source?",
        options: ["src", "href", "alt", "link"],
        answer: "src"
      },

      {
        question: "Which tag creates list item?",
        options: ["<li>", "<ul>", "<ol>", "<list>"],
        answer: "<li>"
      },

      {
        question: "HTML files extension?",
        options: [".html", ".css", ".js", ".java"],
        answer: ".html"
      }

    ]
  },



  // CSS MASTERY
  {
    id: 1,
    title: "CSS Mastery",

    videoUrl:
      "https://www.youtube.com/embed/1Rs2ND1ryYc",

    quiz: [

      {
        question: "CSS stands for?",
        options: [
          "Cascading Style Sheets",
          "Creative Style Syntax",
          "Computer Style Sheets",
          "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
      },

      {
        question: "Which property changes text color?",
        options: ["color", "font-color", "text", "bg"],
        answer: "color"
      },

      {
        question: "Which property changes background?",
        options: [
          "background-color",
          "bg",
          "background-style",
          "color-bg"
        ],
        answer: "background-color"
      },

      {
        question: "Which CSS layout is one-dimensional?",
        options: [
          "Flexbox",
          "Grid",
          "Float",
          "Inline"
        ],
        answer: "Flexbox"
      },

      {
        question: "Which property adds spacing inside?",
        options: [
          "padding",
          "margin",
          "border",
          "gap"
        ],
        answer: "padding"
      },

      {
        question: "Which property adds outside spacing?",
        options: [
          "margin",
          "padding",
          "gap",
          "border"
        ],
        answer: "margin"
      },

      {
        question: "Which property makes text bold?",
        options: [
          "font-weight",
          "bold",
          "text-bold",
          "font-style"
        ],
        answer: "font-weight"
      },

      {
        question: "Which property rounds corners?",
        options: [
          "border-radius",
          "corner",
          "radius",
          "round"
        ],
        answer: "border-radius"
      },

      {
        question: "Which CSS system is two-dimensional?",
        options: [
          "Grid",
          "Flexbox",
          "Inline",
          "Float"
        ],
        answer: "Grid"
      },

      {
        question: "Which property changes font size?",
        options: [
          "font-size",
          "text-size",
          "size",
          "font"
        ],
        answer: "font-size"
      }

    ]
  },



  // JAVASCRIPT ADVANCED
  {
    id: 2,
    title: "JavaScript Advanced",

    videoUrl:
      "https://www.youtube.com/embed/PkZNo7MFNFg",

    quiz: [

      {
        question: "What is closure?",
        options: [
          "Function with memory",
          "Loop",
          "Variable",
          "DOM"
        ],
        answer: "Function with memory"
      },

      {
        question: "Which keyword declares block scope?",
        options: ["let", "var", "scope", "block"],
        answer: "let"
      },

      {
        question: "Promise has how many states?",
        options: ["3", "2", "5", "1"],
        answer: "3"
      },

      {
        question: "Which method converts JSON to object?",
        options: [
          "JSON.parse",
          "JSON.stringify",
          "parseJSON",
          "toObject"
        ],
        answer: "JSON.parse"
      },

      {
        question: "Which symbol is arrow function?",
        options: ["=>", "->", "::", "=="],
        answer: "=>"
      },

      {
        question: "Which method adds array item?",
        options: ["push", "pop", "shift", "slice"],
        answer: "push"
      },

      {
        question: "DOM stands for?",
        options: [
          "Document Object Model",
          "Data Object Management",
          "Digital Object Method",
          "Document Order Method"
        ],
        answer: "Document Object Model"
      },

      {
        question: "Which removes last array item?",
        options: ["pop", "push", "slice", "map"],
        answer: "pop"
      },

      {
        question: "Which keyword creates constant?",
        options: ["const", "var", "let", "fixed"],
        answer: "const"
      },

      {
        question: "Async keyword makes function?",
        options: [
          "Asynchronous",
          "Synchronous",
          "Static",
          "Loop"
        ],
        answer: "Asynchronous"
      }

    ]
  },



  // REACT BASICS
  {
    id: 3,
    title: "React Basics",

    videoUrl:
      "https://www.youtube.com/embed/bMknfKXIFA8",

    quiz: [

      {
        question: "What is React?",
        options: [
          "Library",
          "Database",
          "OS",
          "Language"
        ],
        answer: "Library"
      },

      {
        question: "Who developed React?",
        options: [
          "Facebook",
          "Google",
          "Microsoft",
          "Netflix"
        ],
        answer: "Facebook"
      },

      {
        question: "JSX stands for?",
        options: [
          "JavaScript XML",
          "JSON XML",
          "Java Syntax XML",
          "Java XHTML"
        ],
        answer: "JavaScript XML"
      },

      {
        question: "Which hook manages state?",
        options: [
          "useState",
          "useFetch",
          "useEffect",
          "useData"
        ],
        answer: "useState"
      },

      {
        question: "Props are used to?",
        options: [
          "Pass data",
          "Delete data",
          "Style app",
          "Store DB"
        ],
        answer: "Pass data"
      },

      {
        question: "Which hook handles side effects?",
        options: [
          "useEffect",
          "useState",
          "useFetch",
          "useDOM"
        ],
        answer: "useEffect"
      },

      {
        question: "React uses which DOM?",
        options: [
          "Virtual DOM",
          "Simple DOM",
          "Shadow DOM",
          "HTML DOM"
        ],
        answer: "Virtual DOM"
      },

      {
        question: "React components return?",
        options: ["JSX", "SQL", "CSS", "JSON"],
        answer: "JSX"
      },

      {
        question: "React is mainly for?",
        options: [
          "UI",
          "Backend",
          "Database",
          "Networking"
        ],
        answer: "UI"
      },

      {
        question: "React app starts from?",
        options: [
          "App.js",
          "index.css",
          "main.html",
          "server.js"
        ],
        answer: "App.js"
      }

    ]
  },



  // REACT + FIREBASE
  {
    id: 4,
    title: "React + Firebase Bootcamp",

    videoUrl:
      "https://www.youtube.com/embed/PKwu15ldZ7k",

    quiz: [

      {
        question: "Firebase is developed by?",
        options: [
          "Google",
          "Meta",
          "Amazon",
          "Netflix"
        ],
        answer: "Google"
      },

      {
        question: "Firestore is?",
        options: [
          "Database",
          "Frontend",
          "Compiler",
          "Video Player"
        ],
        answer: "Database"
      },

      {
        question: "Which package installs Firebase?",
        options: [
          "firebase",
          "react-firebase",
          "db-fire",
          "firestore"
        ],
        answer: "firebase"
      },

      {
        question: "Which method initializes Firebase?",
        options: [
          "initializeApp",
          "startFirebase",
          "firebaseInit",
          "createDB"
        ],
        answer: "initializeApp"
      },

      {
        question: "Firestore stores data in?",
        options: [
          "Collections",
          "Tables",
          "Rows",
          "Sheets"
        ],
        answer: "Collections"
      },

      {
        question: "Firebase Authentication is used for?",
        options: [
          "Login",
          "Video",
          "Styling",
          "Animation"
        ],
        answer: "Login"
      },

      {
        question: "Which React hook stores state?",
        options: [
          "useState",
          "useFirebase",
          "useStore",
          "useData"
        ],
        answer: "useState"
      },

      {
        question: "Firestore document contains?",
        options: [
          "Fields",
          "Rows",
          "Functions",
          "Classes"
        ],
        answer: "Fields"
      },

      {
        question: "Firebase can store?",
        options: [
          "Images",
          "Videos",
          "Files",
          "All of these"
        ],
        answer: "All of these"
      },

      {
        question: "React Router is used for?",
        options: [
          "Navigation",
          "Database",
          "Styling",
          "Hosting"
        ],
        answer: "Navigation"
      }

    ]
  }

];

  const course = courses[id];

  const [completed, setCompleted] = useState(false);

const [completedLessons, setCompletedLessons] = useState([0]);
const [currentLesson, setCurrentLesson] = useState(0);

const progress =
  completedLessons >= 1 ? 100 : 0;

  const quizUnlocked = completedLessons >= 1;
  const [showQuiz, setShowQuiz] = useState(false);

const [quizPassed, setQuizPassed] = useState(false);

  return (
  <div
    style={{
      background: darkMode ? "#111827" : "#ffffff",
      padding: "30px",
      justifyContent: "center",
      marginTop: "20px",
    }}
  >
    <h1 style={{ color: "white" }}>
      {course.title}
    </h1>

    <iframe
  width="100%"
  height="500"
  src={course.videoUrl}
  title="Course Video"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  style={{
    borderRadius: "20px",
    marginBottom: "20px",
  }}
></iframe>

<button
  onClick={() => {
    setCompletedLessons(1);
  }}
  style={{
    display: "block",
    marginTop: "20px auto",
    padding: "12px 25px",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",

  }}
>
  Complete Lesson
</button>

    {/* Progress Section */}
    <div
      style={{
        marginTop: "30px",
        background: darkMode ? "#1e293b" : "white",
        padding: "20px",
        borderRadius: "15px",
        color: darkMode ? "white" : "black",
      }}
    >
      <h2>Course Progress</h2>

      <div
        style={{
          width: "100%",
          height: "12px",
          background: "#334155",
          borderRadius: "10px",
          marginTop: "15px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "#22c55e",
            borderRadius: "10px",
          }}
        />
      </div>

      <p style={{ marginTop: "10px" }}>
        {completedLessons >= 1 ? "Course Completed" : "Watch video to complete course"}
      </p>
    </div>

    <div
  style={{
    marginTop: "25px",
    textAlign: "center",
  }}
>
  <button
    onClick={() => navigate(`/notes/${course.title}`)}
    style={{
      background: "#8b5cf6",
      color: "white",
      border: "none",
      padding: "14px 28px",
      borderRadius: "12px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      boxShadow: "0 0 15px rgba(139,92,246,0.5)",
    }}
  >
    📘 View Notes
  </button>
</div>

    {/* Quiz Status */}
    <div
      style={{
        marginTop: "20px",
        color: completed ? "#22c55e" : "#facc15",
        fontWeight: "bold",
        fontSize: "18px",
      }}
    >
      {quizUnlocked
        ? "✅ All Lesson Completed"
        : "🔒 Finish all lessons to unlock quiz"}
    </div>

    {/* Quiz Section */}
    {quizUnlocked && (
      <div
        style={{
          background: darkMode ? "#1e293b" : "#ffffff" ,
          padding: "30px",
          borderRadius: "15px",
          marginTop: "30px",
          color: darkMode ? "#ffffff" : "#111827",
          maxWidth: "800px",
          width: "100%",
          marginLeft: "auto",
          marginRight: "auto",
          boxShadow: "0 0 20px rgba(0,0,0,0.3)",
        }}
      >
        {!showQuiz ? (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              onClick={() => setShowQuiz(true)}
              style={{
                background: "#22c55e",
                border: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Start Quiz
            </button>
          </div>
        ) : (
          <div>
            <h2>Quiz</h2>

            {course.quiz.map((q, index) => (
              <div key={index} style={{ marginBottom: "35px" }}>
                <h3>
                  {index + 1}. {q.question}
                </h3>

                {q.options.map((option, i) => (
                  <div key={i}>
                    <label>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        onChange={() =>
                          setSelectedAnswers({
                            ...selectedAnswers,
                            [index]: option,
                          })
                        }
                      />

                      {" "}{option}
                    </label>
                  </div>
                ))}
              </div>
            ))}

            <button
              onClick={() => {
                let total = 0;

                course.quiz.forEach((q, index) => {
                  if (selectedAnswers[index] === q.answer) {
                    total++;
                  }
                });

                setScore(total);

                if (total >= 7) {
                  

                  localStorage.setItem(
                    `certificate_${course.title}_${userEmail}`,
                    "true");
              

                  alert("🎉 Certificate Unlocked!");
                }
              }}
              style={{
                padding: "12px 25px",
                border: "none",
                borderRadius: "10px",
                background: "#06b6d4",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Submit Quiz
            </button>

            {score !== null && (
              <h2
                style={{
                  marginTop: "20px",
                  color: "#22c55e",
                }}
              >
                Your Score: {score} / {course.quiz.length}
              </h2>
            )}
          </div>
        )}
      </div>
    )}
  </div>
);
};

export default CoursePage;