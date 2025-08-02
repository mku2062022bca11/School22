import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Welcome from './pages/Welcome';
import WhoWeAre from './pages/WhoWeAre';
import LearningEdge from './pages/LearningEdge';
import AdmissionDesk from './pages/AdmissionDesk';
import Campus from './pages/Campus';
import StudentPulse from './pages/StudentPulse';
import Regulations from './pages/Regulations';
import Snapshots from './pages/Snapshots';
import ReachOut from './pages/ReachOut';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen transition-all duration-500">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Welcome />} />
              <Route path="/who-we-are" element={<WhoWeAre />} />
              <Route path="/learning-edge" element={<LearningEdge />} />
              <Route path="/admission-desk" element={<AdmissionDesk />} />
              <Route path="/campus" element={<Campus />} />
              <Route path="/student-pulse" element={<StudentPulse />} />
              <Route path="/regulations" element={<Regulations />} />
              <Route path="/snapshots" element={<Snapshots />} />
              <Route path="/reach-out" element={<ReachOut />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;