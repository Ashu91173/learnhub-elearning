import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CoursePage from "./pages/CoursePage";
import Courses from "./pages/Courses";
import Certificates from "./pages/Certificates";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Signup from "./pages/Signup";
import Notes from "./pages/Notes";
import ScrollToTop from "./components/ScrollToTop";
import CertificatePage from "./pages/CertificatePage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <>
      <ScrollToTop />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/course/:id" element={<CoursePage />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/certificates" element={<Certificates />} />
      <Route path="/certificate/:title" element={<CertificatePage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/notes/:id" element={<Notes />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
    </>
  );
}

export default App;