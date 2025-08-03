'use client';
import React from 'react';
import Link from 'next/link';

const dummyCourses = [
  {
    id: '1',
    title: 'Intro to Biology: The Foundation of Life 🌱',
    teacher: 'Mr. Kelvin',
    thumbnail: 'https://i.ytimg.com/vi/1oDaHRbIDH8/hqdefault.jpg',
    views: '5.3K',
    uploaded: '2 days ago',
  },
  {
    id: '2',
    title: 'WAEC English Made Easy ✍️',
    teacher: 'Mrs. Janet',
    thumbnail: 'https://i.ytimg.com/vi/09R8_2nJtjg/hqdefault.jpg',
    views: '2.1K',
    uploaded: '1 week ago',
  },
  {
    id: '3',
    title: 'Basic Algebra for Beginners ➗',
    teacher: 'Mr. James',
    thumbnail: 'https://i.ytimg.com/vi/K4TOrB7at0Y/hqdefault.jpg',
    views: '8.9K',
    uploaded: '4 days ago',
  },
  {
    id: '4',
    title: 'Introduction to Chemistry 🧪',
    teacher: 'Mrs. Ada',
    thumbnail: 'https://i.ytimg.com/vi/eVTXPUF4Oz4/hqdefault.jpg',
    views: '3.2K',
    uploaded: '3 days ago',
  },
  {
    id: '5',
    title: 'Learn Geography with Maps 🌍',
    teacher: 'Mr. Tobi',
    thumbnail: 'https://i.ytimg.com/vi/XmBnZn8hWSo/hqdefault.jpg',
    views: '1.4K',
    uploaded: '2 weeks ago',
  },
  {
    id: '6',
    title: 'Intro to Physics: Motion & Force ⚡️',
    teacher: 'Mrs. Bisi',
    thumbnail: 'https://i.ytimg.com/vi/wTcNtgA6gHs/hqdefault.jpg',
    views: '7.7K',
    uploaded: '5 days ago',
  },
  {
    id: '7',
    title: 'Master Essay Writing in WAEC 📘',
    teacher: 'Miss Funmi',
    thumbnail: 'https://i.ytimg.com/vi/ScMzIvxBSi4/hqdefault.jpg',
    views: '6.4K',
    uploaded: '6 days ago',
  },
  {
    id: '8',
    title: 'Computer Science Basics 💻',
    teacher: 'Mr. Tony',
    thumbnail: 'https://i.ytimg.com/vi/xsXYPoX7a1o/hqdefault.jpg',
    views: '10.3K',
    uploaded: '1 day ago',
  },
];

export default function StudentCourses() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📺 Your Courses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dummyCourses.map((course) => (
          <Link
            key={course.id}
            href={`/dashboard/student/courses/${course.id}`}
            className="group"
          >
            <div className="w-full">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="rounded-lg w-full aspect-video object-cover mb-2 transition-transform group-hover:scale-[1.02]"
              />
              <div className="space-y-1">
                <h2 className="text-md font-semibold text-gray-900 leading-tight line-clamp-2">
                  {course.title}
                </h2>
                <p className="text-sm text-gray-500">{course.teacher}</p>
                <p className="text-xs text-gray-400">
                  {course.views} views • {course.uploaded}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
