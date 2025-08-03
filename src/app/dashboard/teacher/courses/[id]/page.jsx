'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const dummyCourses = {
  '21': {
    title: 'Intro to Biology: The Foundation of Life 🌱',
    type: 'video',
    teacher: 'Mr. Kelvin',
    description: `In this course, Mr. Kelvin walks you through the fascinating world of Biology. You'll learn about cells, organisms, ecosystems, and the fundamentals of life itself. Whether you're preparing for WAEC, NECO, or JAMB, this video will help you build a strong foundation.

✅ What you'll learn:
- What is Biology?
- The 7 characteristics of living things
- Introduction to cell structure
- The basics of classification

🧠 Perfect for science students, visual learners, and anyone curious about life!`,
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    uploadDate: 'July 20, 2025',
    views: '5.3K',
  },
  '22': {
    title: 'WAEC English Language PDF Full Guide 📘',
    type: 'document',
    teacher: 'Mrs. Janet',
    description: `This downloadable WAEC English guide includes detailed breakdowns of past questions, essay formats, grammar rules, and comprehension practice.

📘 What's inside:
- WAEC formats from 2015–2024
- Common essay topics & tips
- Summary & comprehension strategies
- Grammar and punctuation hacks

📝 Ideal for last-minute study or long-term prep.`,
    url: '/dummy.pdf',
    uploadDate: 'July 18, 2025',
    views: '3.1K',
  },
};

export default function CourseDetailPage() {
  const { id } = useParams();
  const course = dummyCourses[id];
  const [showFullDesc, setShowFullDesc] = useState(false);

  if (!course) return <p className="text-center text-red-500">🚫 Course not found</p>;

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      {/* Media (Video or Download Link) */}
      {course.type === 'video' ? (
        <div className="w-full aspect-video rounded-lg overflow-hidden shadow-lg">
          <video className="w-full h-full" controls>
            <source src={course.url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ) : (
        <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg shadow-inner">
          <a
            href={course.url}
            download
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-lg"
          >
            📥 Download {course.title}
          </a>
        </div>
      )}

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{course.title}</h1>

      {/* Meta Info */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between text-sm text-gray-600">
        <p>Uploaded by <span className="font-semibold">{course.teacher}</span></p>
        <p>{course.uploadDate} · {course.views} views</p>
      </div>

      {/* Description */}
      <div className="bg-gray-100 p-4 rounded-lg">
        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="text-blue-600 hover:underline font-medium mb-2"
        >
          {showFullDesc ? 'Hide description' : 'Show full description'}
        </button>
        {showFullDesc && (
          <p className="text-gray-800 whitespace-pre-line mt-2">{course.description}</p>
        )}
      </div>
    </div>
  );
}
