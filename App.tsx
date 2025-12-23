import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SchoolPresentation from './pages/SchoolPresentation';
import CollegePresentation from './pages/CollegePresentation';
import InvestorPresentation from './pages/InvestorPresentation';
import VisionMission from './pages/VisionMission';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="bg-navy-900 min-h-screen text-slate-200 font-sans selection:bg-teal-500 selection:text-navy-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/school" element={<SchoolPresentation />} />
          <Route path="/college" element={<CollegePresentation />} />
          <Route path="/investor" element={<InvestorPresentation />} />
          <Route path="/vision" element={<VisionMission />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;