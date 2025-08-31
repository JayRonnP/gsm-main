import React, { useState, useEffect } from 'react';

function ICT() {
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      title: 'Fire Incident - Barangay Hall',
      type: 'Fire',
      severity: 'High',
      status: 'Analyzing',
      location: 'Barangay Hall, Main Street',
      uploadedAt: '2024-06-15 14:30',
      files: 3,
      confidence: 85,
      description: 'Multiple photos showing smoke and flames from building',
      analysis: 'AI detected fire indicators: smoke, flames, emergency vehicles',
      recommendations: ['Deploy fire trucks immediately', 'Evacuate nearby buildings', 'Contact fire department']
    },
    {
      id: 2,
      title: 'Flood Damage Assessment',
      type: 'Flood',
      severity: 'Medium',
      status: 'Verified',
      location: 'Riverside Community',
      uploadedAt: '2024-06-15 12:15',
      files: 5,
      confidence: 92,
      description: 'Video showing flooded streets and damaged properties',
      analysis: 'AI confirmed flood damage: standing water, damaged infrastructure, affected vehicles',
      recommendations: ['Deploy rescue teams', 'Set up evacuation centers', 'Assess structural damage']
    },
    {
      id: 3,
      title: 'Vehicle Accident Scene',
      type: 'Accident',
      severity: 'Medium',
      status: 'Processing',
      location: 'Highway Junction',
      uploadedAt: '2024-06-15 11:45',
      files: 2,
      confidence: 78,
      description: 'Photos of vehicle collision with minor injuries',
      analysis: 'AI detected accident indicators: damaged vehicles, emergency response, traffic disruption',
      recommendations: ['Deploy medical team', 'Manage traffic flow', 'Document scene for investigation']
    }
  ]);

  const [selectedIncident, setSelectedIncident] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter incidents
  const filteredIncidents = incidents.filter(incident => {
    const matchesStatus = filterStatus === 'All' || incident.status === filterStatus;
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Simulate AI analysis
  const simulateAnalysis = async (incidentId) => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate analysis progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setAnalysisProgress(i);
    }

    // Update incident status
    setIncidents(prev => prev.map(incident => 
      incident.id === incidentId 
        ? { ...incident, status: 'Verified', confidence: Math.floor(Math.random() * 20) + 80 }
        : incident
    ));

    setIsAnalyzing(false);
    setAnalysisProgress(0);
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Analyzing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Processing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Verified': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="mx-1 mt-1 p-4 sm:p-6 dark:bg-slate-900 bg-white dark:text-slate-300 rounded-lg shadow-lg h-full overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">Incident Classification Tool (ICT)</h1>
        <p className="text-gray-600 dark:text-slate-400 mb-6">
          AI-powered system that automatically analyzes uploaded photos and videos to categorize incidents 
          and provide verification results for faster emergency response.
        </p>

        {/* Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">📊</div>
            </div>
            <h3 className="font-semibold text-lg">{incidents.length}</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Total Incidents</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">✅</div>
            </div>
            <h3 className="font-semibold text-lg">
              {incidents.filter(i => i.status === 'Verified').length}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Verified</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">🔄</div>
            </div>
            <h3 className="font-semibold text-lg">
              {incidents.filter(i => i.status === 'Analyzing' || i.status === 'Processing').length}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Processing</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">🎯</div>
            </div>
            <h3 className="font-semibold text-lg">
              {Math.round(incidents.reduce((acc, i) => acc + i.confidence, 0) / incidents.length)}%
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Avg. Confidence</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200 text-sm"
            >
              <option value="All">All Status</option>
              <option value="Analyzing">Analyzing</option>
              <option value="Processing">Processing</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
            <input
              type="text"
              placeholder="Search incidents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200 text-sm"
            />
          </div>
          <div className="text-sm text-gray-600 dark:text-slate-400">
            {filteredIncidents.length} of {incidents.length} incidents
          </div>
        </div>

        {/* Incidents List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {filteredIncidents.map((incident) => (
            <div key={incident.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200 dark:border-slate-700">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-slate-200 mb-1">
                    {incident.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-slate-400">{incident.location}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(incident.severity)}`}>
                    {incident.severity}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(incident.status)}`}>
                    {incident.status}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Type:</span>
                  <span className="font-medium">{incident.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Files:</span>
                  <span className="font-medium">{incident.files} media</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Confidence:</span>
                  <span className="font-medium">{incident.confidence}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Uploaded:</span>
                  <span className="font-medium">{incident.uploadedAt}</span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-sm text-gray-700 dark:text-slate-300">{incident.description}</p>
                <p className="text-xs text-gray-600 dark:text-slate-400">{incident.analysis}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedIncident(incident)}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs"
                >
                  View Details
                </button>
                {incident.status === 'Analyzing' && (
                  <button
                    onClick={() => simulateAnalysis(incident.id)}
                    className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs"
                  >
                    Analyze Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Analysis Progress */}
        {isAnalyzing && (
          <div className="mb-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <h3 className="font-semibold mb-4">🤖 AI Analysis in Progress</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Analyzing media files...</span>
                  <span className="text-sm text-gray-600 dark:text-slate-400">{analysisProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>
                <div className="text-sm text-gray-600 dark:text-slate-400">
                  Processing: Image recognition → Incident classification → Severity assessment → Recommendations
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Incident Details Modal */}
        {selectedIncident && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40 p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-full max-w-2xl my-8 overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Incident Details</h2>
                <button
                  onClick={() => setSelectedIncident(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">{selectedIncident.title}</h3>
                  <p className="text-gray-600 dark:text-slate-400">{selectedIncident.location}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Type:</span>
                    <span className="ml-2 font-medium">{selectedIncident.type}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Severity:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${getSeverityColor(selectedIncident.severity)}`}>
                      {selectedIncident.severity}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Status:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedIncident.status)}`}>
                      {selectedIncident.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Confidence:</span>
                    <span className="ml-2 font-medium">{selectedIncident.confidence}%</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">AI Analysis Results</h4>
                  <p className="text-sm text-gray-700 dark:text-slate-300 mb-2">{selectedIncident.analysis}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Recommended Actions</h4>
                  <ul className="text-sm space-y-1">
                    {selectedIncident.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setSelectedIncident(null)}
                    className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ICT System Info */}
        <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
          <h3 className="font-semibold text-lg mb-3">🤖 ICT System Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">Image Recognition:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-slate-300">
                <li>• Fire detection (smoke, flames)</li>
                <li>• Flood assessment (water levels, damage)</li>
                <li>• Accident analysis (vehicle damage, injuries)</li>
                <li>• Structural damage evaluation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Video Analysis:</h4>
              <ul className="space-y-1 text-gray-700 dark:text-slate-300">
                <li>• Motion detection and tracking</li>
                <li>• Emergency vehicle identification</li>
                <li>• Crowd behavior analysis</li>
                <li>• Real-time incident monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ICT;

// Incident Classification Tool Component
// Sub Module of Incident Response & Recovery
