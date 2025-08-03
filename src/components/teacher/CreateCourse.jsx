'use client';
import React, { useState } from 'react';

const CreateCourse = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('video');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file || !thumbnail) {
      alert('Please upload both a course file and a thumbnail image.');
      return;
    }

    const newCourse = {
      id: Math.random(),
      title,
      type,
      description,
      teacher: 'You (Dummy)',
      url: URL.createObjectURL(file),
      thumbnail: URL.createObjectURL(thumbnail),
    };

    onCreate(newCourse);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8 bg-white rounded-xl shadow-md space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">📚 Upload a New Course</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Course Type */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="video">🎥 Video</option>
          <option value="pdf">📄 Document (PDF)</option>
        </select>

        {/* Description */}
        <textarea
          placeholder="Course Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
          rows={5}
        />

        {/* File Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Upload {type === 'video' ? 'Video File' : 'PDF File'}
          </label>
          <input
            type="file"
            accept={type === 'video' ? 'video/*' : 'application/pdf'}
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Thumbnail Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Upload Course Thumbnail (image)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files[0])}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
          {thumbnail && (
            <img
              src={URL.createObjectURL(thumbnail)}
              alt="Thumbnail Preview"
              className="w-32 h-20 object-cover rounded mt-2"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 transition-all text-white py-3 rounded-md font-semibold text-lg"
        >
          🚀 Upload Course
        </button>
      </form>
    </div>
  );
};

export default CreateCourse;
