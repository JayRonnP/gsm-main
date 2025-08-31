import React, { useState, useRef } from 'react';

const UploadIncident = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [incidentType, setIncidentType] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // File validation
  const validateFile = (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/avi', 'video/mov'];
    const maxSize = 50 * 1024 * 1024; // 50MB

    if (!validTypes.includes(file.type)) {
      alert('Please upload only images (JPEG, PNG, GIF) or videos (MP4, AVI, MOV)');
      return false;
    }

    if (file.size > maxSize) {
      alert('File size must be less than 50MB');
      return false;
    }

    return true;
  };

  // Handle file selection
  const handleFileSelect = (selectedFiles) => {
    const validFiles = Array.from(selectedFiles).filter(validateFile);
    
    if (validFiles.length > 0) {
      const newFiles = validFiles.map(file => ({
        id: Date.now() + Math.random(),
        file,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
        name: file.name,
        size: file.size,
        type: file.type
      }));
      
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = e.dataTransfer.files;
    handleFileSelect(droppedFiles);
  };

  // Remove file
  const removeFile = (fileId) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === fileId);
      if (fileToRemove && fileToRemove.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== fileId);
    });
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Simulate upload process
  const handleUpload = async () => {
    if (files.length === 0) {
      alert('Please select at least one file to upload');
      return;
    }

    if (!incidentType || !location || !description) {
      alert('Please fill in all required fields');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setUploadProgress(i);
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    setUploading(false);
    setUploadProgress(0);
    
    // Here you would typically send the data to your backend
    console.log('Uploading files:', {
      files: files.map(f => ({ name: f.name, type: f.type, size: f.size })),
      incidentType,
      location,
      description
    });

    alert('Files uploaded successfully! Incident will be analyzed by ICT system.');
    
    // Clear form
    setFiles([]);
    setIncidentType('');
    setLocation('');
    setDescription('');
  };

  return (
    <div className="mx-1 mt-1 p-4 sm:p-6 dark:bg-slate-900 bg-white dark:text-slate-300 rounded-lg shadow-lg">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">Photo/Video Upload</h1>
        <p className="text-gray-600 dark:text-slate-400 mb-6">
          Upload photos or videos of incidents for verification and quicker response. 
          Files will be automatically analyzed by our ICT system.
        </p>

        {/* Upload Area */}
        <div className="mb-8">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragOver 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-gray-300 dark:border-slate-600 hover:border-gray-400 dark:hover:border-slate-500'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="space-y-4">
              <div className="text-6xl">📸</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Drop files here or click to browse
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                  Support for images (JPEG, PNG, GIF) and videos (MP4, AVI, MOV) up to 50MB
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Choose Files
                </button>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={(e) => handleFileSelect(e.target.files)}
              className="hidden"
            />
          </div>
        </div>

        {/* Incident Details Form */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Incident Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Incident Type *</label>
              <select
                value={incidentType}
                onChange={(e) => setIncidentType(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                required
              >
                <option value="">Select incident type</option>
                <option value="fire">Fire</option>
                <option value="flood">Flood</option>
                <option value="earthquake">Earthquake</option>
                <option value="typhoon">Typhoon</option>
                <option value="accident">Accident</option>
                <option value="power_outage">Power Outage</option>
                <option value="medical_emergency">Medical Emergency</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location *</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter incident location"
                className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
                required
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened..."
              rows={4}
              className="w-full px-3 py-2 border rounded-lg dark:bg-slate-700 dark:text-slate-200"
              required
            />
          </div>
        </div>

        {/* File Preview */}
        {files.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Selected Files ({files.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {files.map((file) => (
                <div key={file.id} className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-4">
                  {file.preview ? (
                    <img
                      src={file.preview}
                      alt={file.name}
                      className="w-full h-32 object-cover rounded mb-3"
                    />
                  ) : (
                    <div className="w-full h-32 bg-gray-100 dark:bg-slate-700 rounded mb-3 flex items-center justify-center">
                      <span className="text-4xl">🎥</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-gray-600 dark:text-slate-400">
                      {formatFileSize(file.size)}
                    </p>
                    <button
                      onClick={() => removeFile(file.id)}
                      className="w-full px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Progress */}
        {uploading && (
          <div className="mb-8">
            <div className="bg-gray-100 dark:bg-slate-700 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Uploading files...</span>
                <span className="text-sm text-gray-600 dark:text-slate-400">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Upload Button */}
        <div className="flex justify-center">
          <button
            onClick={handleUpload}
            disabled={uploading || files.length === 0}
            className={`px-8 py-3 rounded-lg font-medium transition-colors ${
              uploading || files.length === 0
                ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {uploading ? 'Uploading...' : 'Upload & Analyze Incident'}
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h3 className="font-semibold mb-2">📋 Upload Guidelines:</h3>
          <ul className="text-sm space-y-1 text-gray-700 dark:text-slate-300">
            <li>• Upload clear photos or videos of the incident</li>
            <li>• Include multiple angles if possible</li>
            <li>• Ensure good lighting and focus</li>
            <li>• Provide accurate location and description</li>
            <li>• Files will be automatically analyzed by ICT system</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UploadIncident;

// Photo/Video Upload Component
// Sub Module of Incident Response & Recovery