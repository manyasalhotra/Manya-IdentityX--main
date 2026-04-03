import React from 'react';
import { BookOpen, ShieldAlert, Cpu } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto py-8">
      
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-4">About Identity<span className="text-primary">X</span></h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Solving the challenge of fuzzy identity matching in complex public records.
        </p>
      </div>

      <div className="space-y-12">
        
        {/* The Problem */}
        <div className="glass-card p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-bl-full -mr-16 -mt-16 z-0"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
              <ShieldAlert className="text-red-500 w-8 h-8" /> The Problem
            </h3>
            <p className="text-slate-700 leading-relaxed text-lg mb-4">
              In Indian police records and public databases, identity verification faces a massive hurdle: <strong>Hindi to English transliteration.</strong>
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Names are often spelled phonetically by different operators.</li>
              <li>A single name like "Suresh" can be entered as "Sures", "Sursh", or "Suraish".</li>
              <li>Dates of birth often have estimation errors (e.g., matching the year but defaulting to Jan 1st).</li>
              <li>Traditional exact-match database queries completely fail to find these critical links, allowing individuals to slip through the system.</li>
            </ul>
          </div>
        </div>

        {/* The Solution */}
        <div className="glass-card p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-bl-full -mr-16 -mt-16 z-0"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
              <Cpu className="text-green-500 w-8 h-8" /> The IdentityX Solution
            </h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              IdentityX is built specifically to address these transliteration and data-entry challenges using advanced algorithmic techniques, entirely within the secure environment of the user's browser.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" /> Levenshtein Distance
                </h4>
                <p className="text-sm text-slate-600">
                  Calculates the minimum number of single-character edits required to change one word into another. It perfectly catches typos like "Ramesh" → "Rumesh".
                </p>
              </div>
              
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" /> Soundex Algorithm
                </h4>
                <p className="text-sm text-slate-600">
                  A phonetic algorithm that indexes names by sound, as pronounced in English. It recognizes that "Aarav" and "Arav" sound identical despite spelling differences.
                </p>
              </div>
            </div>

            <p className="text-slate-700 leading-relaxed mt-6">
              By combining these algorithms with multi-attribute weighted scoring (Name, Father's Name, DOB, Location) and generating smart explanations, IdentityX provides a robust decision-support tool that operates with <strong>Zero Backend</strong>, ensuring complete data privacy.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default About;
