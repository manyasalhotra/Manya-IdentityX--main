import React, { useState } from 'react';
import { calculateFinalScore } from '../utils/matchingLogic';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';
import { Save, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';

const emptyRecord = {
  name: '',
  fatherName: '',
  dob: '',
  location: '',
  firNumber: ''
};

const Compare = () => {
  const [recordA, setRecordA] = useState({ ...emptyRecord });
  const [recordB, setRecordB] = useState({ ...emptyRecord });
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCompare = () => {
    const comparisonResult = calculateFinalScore(recordA, recordB);
    setResult(comparisonResult);
    setSaved(false);
  };

  const handleSave = () => {
    if (!result) return;
    const history = JSON.parse(localStorage.getItem('identityx_history') || '[]');
    const newEntry = {
      id: Date.now().toString(),
      recordA,
      recordB,
      result,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('identityx_history', JSON.stringify([newEntry, ...history]));
    setSaved(true);
  };

  const getColor = (score) => {
    if (score >= 70) return '#22c55e'; // green-500
    if (score >= 40) return '#eab308'; // yellow-500
    return '#ef4444'; // red-500
  };

  const pieData = result ? [
    { name: 'Match', value: result.finalScore, color: getColor(result.finalScore) },
    { name: 'Remaining', value: 100 - result.finalScore, color: '#f1f5f9' }
  ] : [];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Record Comparison Tool</h2>
        <p className="text-slate-500 mt-2">Enter the details of two records to calculate their similarity score.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Record A Panel */}
        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold mb-4 text-slate-700 border-b pb-2">Record A</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordA.name} onChange={(e) => setRecordA({...recordA, name: e.target.value})} placeholder="e.g. Rahul Kumar" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Father's Name</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordA.fatherName} onChange={(e) => setRecordA({...recordA, fatherName: e.target.value})} placeholder="e.g. Suresh Kumar" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
              <input type="date" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordA.dob} onChange={(e) => setRecordA({...recordA, dob: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">City/Location</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordA.location} onChange={(e) => setRecordA({...recordA, location: e.target.value})} placeholder="e.g. Delhi" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">FIR Number</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordA.firNumber} onChange={(e) => setRecordA({...recordA, firNumber: e.target.value})} placeholder="e.g. FIR-2023-001" />
            </div>
          </div>
        </div>

        {/* Record B Panel */}
        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold mb-4 text-slate-700 border-b pb-2">Record B</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordB.name} onChange={(e) => setRecordB({...recordB, name: e.target.value})} placeholder="e.g. Raahul Kumaar" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Father's Name</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordB.fatherName} onChange={(e) => setRecordB({...recordB, fatherName: e.target.value})} placeholder="e.g. Sures Kumar" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
              <input type="date" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordB.dob} onChange={(e) => setRecordB({...recordB, dob: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">City/Location</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordB.location} onChange={(e) => setRecordB({...recordB, location: e.target.value})} placeholder="e.g. New Delhi" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">FIR Number</label>
              <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" value={recordB.firNumber} onChange={(e) => setRecordB({...recordB, firNumber: e.target.value})} placeholder="e.g. FIR-2023-089" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <button 
          onClick={handleCompare}
          className="px-10 py-4 bg-primary text-white text-lg font-bold rounded-xl shadow-lg hover:bg-yellow-600 hover:shadow-xl hover:-translate-y-1 transition duration-300"
        >
          Compare Records
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <div className="mt-12 glass-card p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">Comparison Results</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Score Visualization */}
            <div className="flex flex-col items-center justify-center bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <h4 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-2">Similarity Score</h4>
              <div className="w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                      <Label 
                        value={`${result.finalScore}%`} 
                        position="center" 
                        fill="#1e293b" 
                        style={{ fontSize: '2rem', fontWeight: 'bold' }}
                      />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className={`mt-2 px-4 py-1 rounded-full text-sm font-bold border
                ${result.verdict === 'Likely Match' ? 'bg-green-100 text-green-700 border-green-200' : 
                  result.verdict === 'Possible Match' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 
                  'bg-red-100 text-red-700 border-red-200'}`}
              >
                {result.verdict}
              </div>
            </div>

            {/* Breakdown */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                <h4 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-4 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4" /> Attribute Breakdown
                </h4>
                
                <div className="space-y-4 mt-4">
                  {[
                    { label: 'Name', score: result.breakdown.name, weight: '35%' },
                    { label: 'Father\'s Name', score: result.breakdown.fatherName, weight: '25%' },
                    { label: 'Date of Birth', score: result.breakdown.dob, weight: '25%' },
                    { label: 'Location', score: result.breakdown.location, weight: '15%' }
                  ].map((attr) => (
                    <div key={attr.label}>
                      <div className="flex justify-between items-end mb-1 text-sm font-medium">
                        <span className="text-slate-700">{attr.label} <span className="text-slate-400 text-xs font-normal ml-1">({attr.weight} weight)</span></span>
                        <span style={{ color: getColor(attr.score) }}>{attr.score}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-1000" 
                          style={{ width: `${attr.score}%`, backgroundColor: getColor(attr.score) }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explanation */}
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                  <span className="bg-white p-1 rounded">🧠</span> Smart Explanation
                </h4>
                <p className="text-yellow-900 leading-relaxed text-sm">
                  {result.smartExplanation}
                </p>
              </div>
              
              <div className="flex justify-end">
                <button 
                  onClick={handleSave}
                  disabled={saved}
                  className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors ${saved ? 'bg-green-100 text-green-700 cursor-not-allowed' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
                >
                  {saved ? <><CheckCircle className="w-4 h-4"/> Saved to History</> : <><Save className="w-4 h-4"/> Save to History</>}
                </button>
              </div>

            </div>
          </div>
          
        </div>
      )}
    </div>
  );
};

// Also importing at top is tricky if missing, let's make sure BarChart2 is here:
import { BarChart2 } from 'lucide-react';

export default Compare;
