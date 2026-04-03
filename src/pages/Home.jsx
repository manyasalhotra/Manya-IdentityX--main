import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, BarChart, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Intelligent Identity. <span className="text-primary">Accurate Justice.</span>
        </h1>
        <p className="mt-4 text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          A purely browser-based decision-support system for fuzzy identity matching in Indian police records. No backend, complete privacy.
        </p>
        <Link 
          to="/compare" 
          className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-[2rem] text-white bg-primary hover:bg-yellow-600 md:py-4 md:text-xl md:px-10 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
          Try Demo <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
        
        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4 text-sm font-medium text-slate-500">
          <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm"><ShieldCheck className="w-4 h-4 text-primary mr-2"/> Handles 50+ Name Variations</span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm"><Zap className="w-4 h-4 text-primary mr-2"/> Phonetic Matching</span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm"><BarChart className="w-4 h-4 text-primary mr-2"/> Zero Backend</span>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mt-8">
        
        <div className="glass-card p-8 flex flex-col items-center text-center transform transition duration-500 hover:scale-105">
          <div className="bg-yellow-100 p-4 rounded-full mb-6 text-primary">
            <Zap className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Fuzzy Name Matching</h3>
          <p className="text-slate-600">
            Advanced Levenshtein distance algorithm implemented purely in JavaScript to detect misspellings and variations.
          </p>
        </div>

        <div className="glass-card p-8 flex flex-col items-center text-center transform transition duration-500 hover:scale-105">
          <div className="bg-yellow-100 p-4 rounded-full mb-6 text-primary">
            <BarChart className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Multi-Attribute Scoring</h3>
          <p className="text-slate-600">
            Combines name, father's name, DOB, and location into a unified weighted score for highly accurate matching.
          </p>
        </div>

        <div className="glass-card p-8 flex flex-col items-center text-center transform transition duration-500 hover:scale-105">
          <div className="bg-yellow-100 p-4 rounded-full mb-6 text-primary">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Smart Explanation Engine</h3>
          <p className="text-slate-600">
            Auto-generated, rule-based reasoning explaining exactly why a match was scored likely or unlikely.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Home;
