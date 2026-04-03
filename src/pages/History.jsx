import React, { useState, useEffect } from 'react';
import { Search, Trash2, ChevronDown, ChevronUp, Download } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const savedData = localStorage.getItem('identityx_history');
    if (savedData) {
      setHistory(JSON.parse(savedData));
    }
  }, []);

  const handleClear = () => {
    if(window.confirm('Are you sure you want to clear all history?')) {
      localStorage.removeItem('identityx_history');
      setHistory([]);
    }
  };

  const handleExportCSV = () => {
    if (history.length === 0) return;
    
    // Create CSV header
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Record A Name,Record B Name,Score,Verdict,Smart Explanation\n";
    
    // Add rows
    history.forEach(item => {
      const date = new Date(item.timestamp).toLocaleDateString();
      const recA = item.recordA.name ? item.recordA.name.replace(/,/g, "") : "N/A";
      const recB = item.recordB.name ? item.recordB.name.replace(/,/g, "") : "N/A";
      const score = item.result.finalScore;
      const verdict = item.result.verdict;
      const explanation = item.result.smartExplanation ? item.result.smartExplanation.replace(/,/g, "") : "";
      
      let row = `${date},${recA},${recB},${score},${verdict},${explanation}`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "identityx_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.recordA.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.recordB.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || item.result.verdict === filter;
    return matchesSearch && matchesFilter;
  });

  const getBadgeClass = (verdict) => {
    switch(verdict) {
      case 'Likely Match': return 'bg-green-100 text-green-800 border-green-200';
      case 'Possible Match': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'No Match': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Comparison History</h2>
          <p className="text-slate-500 mt-1">Review past identity match calculations.</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg font-medium transition-colors border border-green-100"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          
          <button 
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition-colors border border-red-100"
          >
            <Trash2 className="w-4 h-4" /> Clear History
          </button>
        </div>
      </div>

      <div className="glass-card mb-8 p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {['All', 'Likely Match', 'Possible Match', 'No Match'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === f ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {filteredHistory.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No past comparisons found matching your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">Date</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">Record A</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">Record B</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">Score</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">Verdict</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((item) => (
                  <React.Fragment key={item.id}>
                    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(item.timestamp).toLocaleDateString()} <span className="text-xs">{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{item.recordA.name || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{item.recordB.name || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm font-bold">{item.result.finalScore}%</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getBadgeClass(item.result.verdict)}`}>
                          {item.result.verdict}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-right">
                        <button 
                          onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                          className="text-primary hover:text-yellow-700 font-medium flex items-center gap-1 ml-auto"
                        >
                          View {expandedId === item.id ? <ChevronUp className="w-4 h-4"/> : <ChevronDown className="w-4 h-4"/>}
                        </button>
                      </td>
                    </tr>
                    {expandedId === item.id && (
                      <tr className="bg-slate-50 border-b border-slate-200 shadow-inner">
                        <td colSpan={6} className="px-6 py-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div>
                               <h5 className="font-semibold text-slate-700 mb-2 border-b pb-1">Name Similarity</h5>
                               <div className="text-2xl font-bold mb-1 text-primary">{item.result.breakdown.name}%</div>
                               <p className="text-xs text-slate-500">{item.recordA.name} ↔ {item.recordB.name}</p>
                            </div>
                            <div>
                               <h5 className="font-semibold text-slate-700 mb-2 border-b pb-1">Father's Name</h5>
                               <div className="text-2xl font-bold mb-1 text-primary">{item.result.breakdown.fatherName}%</div>
                               <p className="text-xs text-slate-500">{item.recordA.fatherName} ↔ {item.recordB.fatherName}</p>
                            </div>
                            <div>
                               <h5 className="font-semibold text-slate-700 mb-2 border-b pb-1">Date of Birth</h5>
                               <div className="text-2xl font-bold mb-1 text-primary">{item.result.breakdown.dob}%</div>
                               <p className="text-xs text-slate-500">{item.recordA.dob || '-'} ↔ {item.recordB.dob || '-'}</p>
                            </div>
                            <div>
                               <h5 className="font-semibold text-slate-700 mb-2 border-b pb-1">Location</h5>
                               <div className="text-2xl font-bold mb-1 text-primary">{item.result.breakdown.location}%</div>
                               <p className="text-xs text-slate-500">{item.recordA.location} ↔ {item.recordB.location}</p>
                            </div>
                            <div className="lg:col-span-4 bg-yellow-50 p-4 rounded-lg border border-yellow-200 mt-2">
                               <h5 className="text-sm font-semibold text-yellow-800 mb-1 flex items-center gap-2">🧠 Smart Explanation</h5>
                               <p className="text-sm text-yellow-900">{item.result.smartExplanation}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
