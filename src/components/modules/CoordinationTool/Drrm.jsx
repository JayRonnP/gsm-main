import React, { useState } from 'react';

function DrrmPLans() {
  const [plans, setPlans] = useState([
    {
      id: 1,
      title: 'Fire Emergency Response Plan',
      category: 'Fire Safety',
      status: 'Active',
      lastUpdated: '2024-06-15',
      priority: 'High',
      description: 'Comprehensive fire emergency response procedures for barangay facilities and residential areas.',
      objectives: [
        'Establish fire response protocols',
        'Coordinate with fire department',
        'Evacuation procedures',
        'Fire prevention measures'
      ],
      responsiblePerson: 'Barangay Captain',
      contactInfo: '+63 912 345 6789',
      attachments: ['Fire_Plan_2024.pdf', 'Evacuation_Map.pdf']
    },
    {
      id: 2,
      title: 'Flood Disaster Management Plan',
      category: 'Water Safety',
      status: 'Active',
      lastUpdated: '2024-06-10',
      priority: 'High',
      description: 'Flood response and management strategies for monsoon season and typhoon events.',
      objectives: [
        'Early warning system implementation',
        'Evacuation center management',
        'Rescue operations coordination',
        'Post-flood recovery procedures'
      ],
      responsiblePerson: 'DRRM Coordinator',
      contactInfo: '+63 923 456 7890',
      attachments: ['Flood_Plan_2024.pdf', 'Evacuation_Centers.pdf']
    },
    {
      id: 3,
      title: 'Earthquake Preparedness Plan',
      category: 'Seismic Safety',
      status: 'Draft',
      lastUpdated: '2024-06-05',
      priority: 'Medium',
      description: 'Earthquake preparedness and response procedures for seismic events.',
      objectives: [
        'Structural assessment protocols',
        'Emergency communication systems',
        'Search and rescue operations',
        'Medical response coordination'
      ],
      responsiblePerson: 'Safety Officer',
      contactInfo: '+63 934 567 8901',
      attachments: ['Earthquake_Plan_Draft.pdf']
    },
    {
      id: 4,
      title: 'Typhoon Response Plan',
      category: 'Weather Safety',
      status: 'Active',
      lastUpdated: '2024-06-12',
      priority: 'High',
      description: 'Comprehensive typhoon response and recovery procedures.',
      objectives: [
        'Pre-typhoon preparations',
        'Evacuation procedures',
        'Emergency shelter management',
        'Post-typhoon assessment'
      ],
      responsiblePerson: 'DRRM Coordinator',
      contactInfo: '+63 923 456 7890',
      attachments: ['Typhoon_Plan_2024.pdf', 'Shelter_Management.pdf']
    }
  ]);

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPlan, setNewPlan] = useState({
    title: '',
    category: '',
    description: '',
    objectives: [''],
    responsiblePerson: '',
    contactInfo: ''
  });

  // Filter plans
  const filteredPlans = plans.filter(plan => {
    const matchesCategory = filterCategory === 'All' || plan.category === filterCategory;
    const matchesSearch = plan.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Draft': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Review': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Archived': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  // Handle add new plan
  const handleAddPlan = () => {
    if (newPlan.title && newPlan.category && newPlan.description) {
      const plan = {
        id: Date.now(),
        ...newPlan,
        status: 'Draft',
        lastUpdated: new Date().toISOString().split('T')[0],
        priority: 'Medium',
        attachments: []
      };
      setPlans(prev => [...prev, plan]);
      setNewPlan({
        title: '',
        category: '',
        description: '',
        objectives: [''],
        responsiblePerson: '',
        contactInfo: ''
      });
      setIsAddModalOpen(false);
    }
  };

  // Add objective field
  const addObjective = () => {
    setNewPlan(prev => ({
      ...prev,
      objectives: [...prev.objectives, '']
    }));
  };

  // Update objective
  const updateObjective = (index, value) => {
    setNewPlan(prev => ({
      ...prev,
      objectives: prev.objectives.map((obj, i) => i === index ? value : obj)
    }));
  };

  return (
    <div className="mx-1 mt-1 p-4 sm:p-6 dark:bg-slate-900 bg-white dark:text-slate-300 rounded-lg shadow-lg h-full overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Barangay-Level DRRM Plans</h1>
            <p className="text-gray-600 dark:text-slate-400">
              Digital storage of local risk reduction and contingency plans, updated regularly.
            </p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm sm:text-base font-medium w-full lg:w-auto"
          >
            + Add New Plan
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">📋</div>
            </div>
            <h3 className="font-semibold text-lg">{plans.length}</h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Total Plans</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">✅</div>
            </div>
            <h3 className="font-semibold text-lg">
              {plans.filter(p => p.status === 'Active').length}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Active Plans</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">📝</div>
            </div>
            <h3 className="font-semibold text-lg">
              {plans.filter(p => p.status === 'Draft').length}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">Draft Plans</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-2xl mr-3">🚨</div>
            </div>
            <h3 className="font-semibold text-lg">
              {plans.filter(p => p.priority === 'High').length}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">High Priority</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200 text-sm"
            >
              <option value="All">All Categories</option>
              <option value="Fire Safety">Fire Safety</option>
              <option value="Water Safety">Water Safety</option>
              <option value="Seismic Safety">Seismic Safety</option>
              <option value="Weather Safety">Weather Safety</option>
            </select>
            <input
              type="text"
              placeholder="Search plans..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200 text-sm"
            />
          </div>
          <div className="text-sm text-gray-600 dark:text-slate-400">
            {filteredPlans.length} of {plans.length} plans
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {filteredPlans.map((plan) => (
            <div key={plan.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200 dark:border-slate-700">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-slate-200 mb-1">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-slate-400">{plan.category}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(plan.priority)}`}>
                    {plan.priority}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(plan.status)}`}>
                    {plan.status}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <p className="text-sm text-gray-700 dark:text-slate-300">{plan.description}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Responsible:</span>
                  <span className="font-medium">{plan.responsiblePerson}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Last Updated:</span>
                  <span className="font-medium">{plan.lastUpdated}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-slate-400">Attachments:</span>
                  <span className="font-medium">{plan.attachments.length} files</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedPlan(plan);
                    setIsModalOpen(true);
                  }}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs"
                >
                  View Details
                </button>
                <button className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Plan Details Modal */}
        {selectedPlan && isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40 p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-full max-w-2xl my-8 overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Plan Details</h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setSelectedPlan(null);
                  }}
                  className="text-gray-500 hover:text-gray-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">{selectedPlan.title}</h3>
                  <p className="text-gray-600 dark:text-slate-400">{selectedPlan.category}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Status:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedPlan.status)}`}>
                      {selectedPlan.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Priority:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${getPriorityColor(selectedPlan.priority)}`}>
                      {selectedPlan.priority}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Responsible:</span>
                    <span className="ml-2 font-medium">{selectedPlan.responsiblePerson}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-slate-400">Contact:</span>
                    <span className="ml-2 font-medium">{selectedPlan.contactInfo}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm text-gray-700 dark:text-slate-300">{selectedPlan.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Objectives</h4>
                  <ul className="text-sm space-y-1">
                    {selectedPlan.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Attachments</h4>
                  <div className="space-y-2">
                    {selectedPlan.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700 rounded">
                        <span className="text-sm">{attachment}</span>
                        <button className="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      setSelectedPlan(null);
                    }}
                    className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add New Plan Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40 p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-full max-w-2xl my-8 overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Add New DRRM Plan</h2>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleAddPlan(); }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Plan Title *</label>
                    <input
                      type="text"
                      value={newPlan.title}
                      onChange={(e) => setNewPlan(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Category *</label>
                    <select
                      value={newPlan.category}
                      onChange={(e) => setNewPlan(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Fire Safety">Fire Safety</option>
                      <option value="Water Safety">Water Safety</option>
                      <option value="Seismic Safety">Seismic Safety</option>
                      <option value="Weather Safety">Weather Safety</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Description *</label>
                    <textarea
                      value={newPlan.description}
                      onChange={(e) => setNewPlan(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Objectives</label>
                    {newPlan.objectives.map((objective, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={objective}
                          onChange={(e) => updateObjective(index, e.target.value)}
                          className="flex-1 px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                          placeholder="Enter objective"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addObjective}
                      className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-sm"
                    >
                      + Add Objective
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Responsible Person</label>
                      <input
                        type="text"
                        value={newPlan.responsiblePerson}
                        onChange={(e) => setNewPlan(prev => ({ ...prev, responsiblePerson: e.target.value }))}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Info</label>
                      <input
                        type="text"
                        value={newPlan.contactInfo}
                        onChange={(e) => setNewPlan(prev => ({ ...prev, contactInfo: e.target.value }))}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
                  >
                    Add Plan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DrrmPLans;
