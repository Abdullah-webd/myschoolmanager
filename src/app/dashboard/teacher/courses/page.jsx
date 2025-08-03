// app/teacher/courses/page.jsx
'use client';
import Link from 'next/link';

const dummyCourses = [
  {
    id: '21',
    title: 'Intro to Biology',
    type: 'video',
    teacher: 'Mr. Kelvin',
  },
  {
    id: '22',
    title: 'WAEC English PDF Guide',
    type: 'document',
    teacher: 'Mrs. Janet',
  },
];

export default function CoursesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Uploaded Courses</h1>
      <div className="grid grid-cols-1 gap-4">
        {dummyCourses.map((course) => (
          <Link key={course.id} href={`/dashboard/teacher/courses/${course.id}`}>
            <div className="bg-white p-4 rounded shadow cursor-pointer hover:bg-gray-50">
              <h2 className="text-xl font-semibold">{course.title}</h2>
              <p className="text-sm text-gray-600">{course.teacher}</p>
              <span className="text-xs px-2 py-1 mt-2 bg-blue-200 inline-block rounded-full">
                {course.type === 'video' ? '🎥 Video' : '📄 Document'}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
