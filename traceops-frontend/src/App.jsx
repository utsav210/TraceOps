import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./i18n/config";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import ReportViewer from "./pages/ReportViewer";
import ContactPage from "./pages/ContactPage";
import MyReportsPage from "./pages/MyReportsPage";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/reports" element={<MyReportsPage />} />
        <Route path="/report/:id" element={<ReportViewer />} />
        <Route path="/contact" element={<ContactPage />} />
        {/* <Route path="/" element={<ContactPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
