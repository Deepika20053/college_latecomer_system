import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import StudentForm from "./pages/studentform";
import DeanDashboard from "./pages/deandashboard";
import WatchmanDashboard from "./pages/watchmandashboard";
import Login from "./pages/login";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Default redirect to Student page */}
        <Route path="/" element={<Navigate to="/student" replace />} />
        
        {/* Pages */}
        <Route path="/student" element={<StudentForm />} />
        <Route path="/dean" element={<DeanDashboard />} />
        <Route path="/watchman" element={<WatchmanDashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
