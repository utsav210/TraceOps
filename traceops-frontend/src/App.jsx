import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import './i18n/config';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ReportViewer from './pages/ReportViewer';
import ContactPage from './pages/ContactPage';
import MyReportsPage from './pages/MyReportsPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/reports" element={<MyReportsPage />} />
        <Route path="/report/:id" element={<ReportViewer />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
}

export default App;
