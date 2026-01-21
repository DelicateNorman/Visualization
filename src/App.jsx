import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ImageQC from './pages/ImageQC';
import ReportGen from './pages/ReportGen';
import ReportQC from './pages/ReportQC';
import History from './pages/History';
import Statistics from './pages/Statistics';
import Help from './pages/Help';
import Settings from './pages/Settings';
import AppLayout from './components/AppLayout';

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/image-qc" element={<ImageQC />} />
          <Route path="/report-gen" element={<ReportGen />} />
          <Route path="/report-qc" element={<ReportQC />} />
          <Route path="/history" element={<History />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/help" element={<Help />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
