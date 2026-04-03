import React from 'react';
import { Database, FileText, Activity, Layers, Cpu, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <Database className="w-6 h-6" />,
    title: "Input Records",
    desc: "User inputs two records with names, DOB, location, etc. into the secure browser environment."
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Levenshtein Distance",
    desc: "Calculates character-level edits needed to transform Name A into Name B, capturing spelling mistakes."
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Soundex Phonetic Check",
    desc: "Encodes names to detect similar sounding variations regardless of spelling (e.g. Kumar vs Kumaar)."
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Weighted Scoring",
    desc: "Combines attributes with precise weights: Name (35%), Father (25%), DOB (25%), Location (15%)."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Smart Explanation",
    desc: "Rules engine processes the sub-scores to generate human-readable reasoning for the match quality."
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-green-500" />,
    title: "Final Verdict",
    desc: "System outputs Likely Match (≥70%), Possible Match (40-69%), or No Match (<40%)."
  }
];

const HowItWorks = () => {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-4">How Identity<span className="text-primary">X</span> Works</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A completely private, in-browser engine that evaluates fuzzy identity overlaps seamlessly through multiple transparent steps.
        </p>
      </div>

      <div className="relative">
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-yellow-100 rounded-full"></div>
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center justify-between group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              <div className="md:w-5/12"></div>
              
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-white border-4 border-yellow-100 shadow-xl group-hover:border-primary transition-colors duration-300 md:my-0 my-4 text-primary">
                {step.icon}
              </div>
              
              <div className="md:w-5/12 group-hover:scale-105 transition-transform duration-300">
                <div className={`glass-card p-6 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'} text-center md:text-left shadow-md`}>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center justify-center md:justify-start gap-2">
                    <span className="text-sm rounded-full bg-primary text-white w-6 h-6 flex items-center justify-center">{index + 1}</span>
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {step.desc}
                  </p>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default HowItWorks;
