"use client"
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

// Student Dashboard Components
import AssignedExams from '@/components/student/AssignedExams'
import StudentAssignments from '@/components/student/StudentAssignments'
import PastResults from '@/components/student/PastResults'
import Messages from "@/Messages/Messages";
import Notifications from '@/Notifications/Notifications'
import Settings from '@/Settings/Settings'
import StudentCourses from '@/components/student/StudentCourses'
import { MessageCircle, Bell } from 'lucide-react';
import { SlidersHorizontal } from 'lucide-react';

function StudentDashboard() {
  const navigate = useRouter()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [stats, setStats] = useState({
    currentGPA: 3.7,
    attendanceRate: 96,
    assignmentsDue: 4,
    upcomingExams: 2
  })

  // useEffect(() => {
  //   const currentUser = localStorage.getItem('currentUser')
  //   const isAuthenticated = localStorage.getItem('isAuthenticated')
    
  //   if (!currentUser || !isAuthenticated) {
  //     navigate.push('/login')
  //     return
  //   }
    
  //   const userData = JSON.parse(currentUser)
  //   if (userData.role !== 'student') {
  //     navigate.push('/login')
  //     return
  //   }
    
  //   setUser(userData)
  // }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('isAuthenticated')
    navigate.push('/')
  }

  const sidebarItems = [
    { id: 'overview', name: 'Dashboard', icon: '🏠' },
    { id: 'assigned-exams', name: 'Assigned Exams', icon: '📝' },
    { id: 'assignments', name: 'Assignments', icon: '📚' },
    { id: 'past-results', name: 'Past Results', icon: '📊' },
    { id: 'student-courses', name: 'Student courses', icon: '📊' },
    { id: "messages", name: "Messages", icon: <MessageCircle/> },
    { id: "notifications", name: "Notifications", icon: <Bell/> },
    { id: "settings", name: "Settings", icon: <SlidersHorizontal className="w-6 h-6 text-gray-600"/> },

  ]

  // if (!user) {
  //   return (
  //     <div className="min-h-screen bg-white flex items-center justify-center">
  //       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  //     </div>
  //   )
  // }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <Link href="/" className="text-blue-600 font-bold text-lg">
            My School Manager
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <nav className="mt-8">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setSidebarOpen(false)
              }}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              <span className="text-xl mr-3">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-gray-500 hover:text-gray-700 mr-4"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <h1 className="text-2xl font-bold text-gray-900">Student Portal</h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Abdullah</p>
                  <p className="text-sm text-gray-500">grade 2</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-4 sm:p-6 lg:p-8">
          {activeTab === 'overview' && (
            <div>
              {/* Welcome Section */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Welcome back, Abdullah! 🎓
                </h2>
                <p className="text-gray-600 text-lg">
                  Ready to continue your learning journey? Here's your academic overview for grade 2.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Current GPA</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.currentGPA}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-green-100 rounded-full">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Attendance Rate</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}%</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-yellow-100 rounded-full">
                      <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 4h6m-6 4h6m-7 4h8" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Assignments Due</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.assignmentsDue}</p>
                    </div>
                  </div>
                </div>
3
                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className="p-3 bg-purple-100 rounded-full">
                      <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Upcoming Exams</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.upcomingExams}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sidebarItems.slice(1).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                    >
                      <div className="text-3xl mb-3">{item.icon}</div>
                      <h4 className="font-semibold text-gray-900 mb-2">{item.name}</h4>
                      <p className="text-gray-600 text-sm">
                        {item.id === 'assigned-exams' && 'Take your assigned online exams'}
                        {item.id === 'assignments' && 'View and submit your homework'}
                        {item.id === 'past-results' && 'Check your previous exam results'}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          

          {activeTab === 'assigned-exams' && <AssignedExams />}
          {activeTab === 'assignments' && <StudentAssignments />}
          {activeTab === 'past-results' && <PastResults />}
          {activeTab === 'student-courses' && <StudentCourses />}
          {activeTab === "messages" && <Messages />}
          {activeTab === "notifications" && <Notifications />}
          {activeTab === "settings" && <Settings />}
        </main>
      </div>
    </div>
  )
}

export default StudentDashboard