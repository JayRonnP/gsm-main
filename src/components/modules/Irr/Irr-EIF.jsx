import React, { useState } from 'react'

function EIF() {
  const [formData, setFormData] = useState({
    incidentType: '',
    location: '',
    severity: '',
    casualties: {
      fatalities: 0,
      injured: 0,
      missing: 0
    },
    description: '',
    reporterName: '',
    reporterContact: '',
    dateTime: '',
    coordinates: {
      latitude: '',
      longitude: ''
    },
    emergencyServices: {
      police: false,
      fire: false,
      ambulance: false,
      rescue: false
    }
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Emergency Incident Report:', formData);
    // Here you would typically send the data to your backend
    alert('Emergency incident report submitted successfully!');
  };

  const emergencyTypes = [
    'Fire',
    'Medical Emergency',
    'Traffic Accident',
    'Natural Disaster',
    'Chemical Spill',
    'Structural Collapse',
    'Violence/Crime',
    'Other'
  ];

  const severityLevels = [
    'Low - Minor incident with no immediate danger',
    'Medium - Moderate risk requiring attention',
    'High - Serious incident requiring immediate response',
    'Critical - Life-threatening situation'
  ];

  return (
    <div className='mx-1 mt-1 p-6 dark:bg-slate-900 bg-white dark:text-slate-300 rounded-lg h-full overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800'>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-red-600 dark:text-red-400">Emergency Incident Form</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Report emergency incidents with detailed information for proper response coordination.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Incident Type */}
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Incident Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Emergency Type *</label>
                <select
                  name="incidentType"
                  value={formData.incidentType}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  required
                >
                  <option value="">Select emergency type</option>
                  {emergencyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Severity Level *</label>
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  required
                >
                  <option value="">Select severity level</option>
                  {severityLevels.map((level, index) => (
                    <option key={index} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Location Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Location/Address *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter full address or location description"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    name="coordinates.latitude"
                    value={formData.coordinates.latitude}
                    onChange={handleInputChange}
                    placeholder="e.g., 14.5995"
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    name="coordinates.longitude"
                    value={formData.coordinates.longitude}
                    onChange={handleInputChange}
                    placeholder="e.g., 120.9842"
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Casualties */}
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Casualties</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Fatalities</label>
                <input
                  type="number"
                  min="0"
                  name="casualties.fatalities"
                  value={formData.casualties.fatalities}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Injured</label>
                <input
                  type="number"
                  min="0"
                  name="casualties.injured"
                  value={formData.casualties.injured}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Missing</label>
                <input
                  type="number"
                  min="0"
                  name="casualties.missing"
                  value={formData.casualties.missing}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                />
              </div>
            </div>
          </div>

          {/* Emergency Services Required */}
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Emergency Services Required</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.keys(formData.emergencyServices).map(service => (
                <div key={service} className="flex items-center">
                  <input
                    type="checkbox"
                    id={service}
                    name={`emergencyServices.${service}`}
                    checked={formData.emergencyServices[service]}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label htmlFor={service} className="ml-2 text-sm font-medium capitalize">
                    {service}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Incident Description */}
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Incident Description</h2>
            
            <div>
              <label className="block text-sm font-medium mb-2">Detailed Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                placeholder="Provide a detailed description of the incident, including what happened, current situation, and any additional relevant information..."
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                required
              />
            </div>
          </div>

          {/* Reporter Information */}
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Reporter Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Reporter Name *</label>
                <input
                  type="text"
                  name="reporterName"
                  value={formData.reporterName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Contact Number *</label>
                <input
                  type="tel"
                  name="reporterContact"
                  value={formData.reporterContact}
                  onChange={handleInputChange}
                  placeholder="Enter contact number"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                  required
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">Date & Time of Report *</label>
              <input
                type="datetime-local"
                name="dateTime"
                value={formData.dateTime}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setFormData({
                incidentType: '',
                location: '',
                severity: '',
                casualties: { fatalities: 0, injured: 0, missing: 0 },
                description: '',
                reporterName: '',
                reporterContact: '',
                dateTime: '',
                coordinates: { latitude: '', longitude: '' },
                emergencyServices: { police: false, fire: false, ambulance: false, rescue: false }
              })}
              className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Clear Form
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Submit Emergency Report
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EIF;

// Events Component
// Sub Module of Public Relations System
