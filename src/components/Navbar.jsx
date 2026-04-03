import React from 'react';
import { NavLink } from 'react-router-dom';
import { Fingerprint, BarChart2, FileText, Info, History } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-primary/10 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center gap-2">
              <Fingerprint className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-slate-800 tracking-tight">Identity<span className="text-primary">X</span></span>
            </NavLink>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <NavLink to="/compare" className={({isActive}) => `flex items-center gap-1 font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}>
              <BarChart2 className="w-4 h-4" /> Compare
            </NavLink>
            <NavLink to="/how-it-works" className={({isActive}) => `flex items-center gap-1 font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}>
              <FileText className="w-4 h-4" /> How It Works
            </NavLink>
            <NavLink to="/history" className={({isActive}) => `flex items-center gap-1 font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}>
              <History className="w-4 h-4" /> History
            </NavLink>
            <NavLink to="/about" className={({isActive}) => `flex items-center gap-1 font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}>
              <Info className="w-4 h-4" /> About
            </NavLink>
          </div>

          <div className="md:hidden flex items-center">
             {/* Mobile menu button could go here */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
