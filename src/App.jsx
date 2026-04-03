import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Compare from './pages/Compare';
import HowItWorks from './pages/HowItWorks';
import History from './pages/History';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="bg-white py-6 border-t border-slate-200">
          <div className="container mx-auto px-4 text-center text-slate-500">
            &copy; {new Date().getFullYear()} IdentityX. All rights reserved.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
