"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import SendMessagePage from '@/adminMessaging/adminmessage'
import { MessageCircle, Bell, Settings } from 'lucide-react';

// Tab Components
import AddTeachers from '@/components/dashboard/AddTeachers'
import SubmittedQuestions from '@/components/dashboard/SubmittedQuestions'
import AssignExam from '@/components/dashboard/AssignExam'
import ViewResults from '@/components/dashboard/ViewResults'
import Reports from '@/components/dashboard/Reports'
import AddStudents from '@/components/dashboard/AddStudents'

function SchoolDashboard() {
  const navigate = useRouter()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({
    totalStudents: 1247,
    totalTeachers: 89,
    totalClasses: 45,
    attendanceRate: 94
  })

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser')
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    
    if (!currentUser || !isAuthenticated) {
      navigate.push('/login')
      return
    }
    
    const userData = JSON.parse(currentUser)
    if (userData.role !== 'school') {
      navigate.push('/login')
      return
    }
    
    setUser(userData)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('isAuthenticated')
    navigate.push('/')
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'add-teachers', name: 'Add Teachers', icon: '👨‍🏫' },
    { id: 'add-students', name: 'Add Students', icon: '👨‍🎓' },
    { id: 'questions', name: 'Questions', icon: '❓' },
    { id: 'assign-exam', name: 'Assign Exam', icon: '📝' },
    { id: 'results', name: 'View Results', icon: '📈' },
    { id: 'reports', name: 'Reports', icon: '📋' },
    { id: 'sendmessages', name: 'Send Messages', icon: <MessageCircle/> }
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/" className="text-blue-600 font-bold text-xl mr-8">
                My School Manager
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">{user.schoolName || user.name}</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.schoolName || user.name}</p>
                <p className="text-sm text-gray-500">School Administrator</p>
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

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div>
            {/* Welcome Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome back! 👋
              </h2>
              <p className="text-gray-600 text-lg">
                Here's what's happening at your school today.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Students</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalStudents.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-full">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Teachers</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalTeachers}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Classes</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalClasses}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-yellow-100 rounded-full">
                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Attendance Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tabs.slice(1).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="text-3xl mb-3">{tab.icon}</div>
                    <h4 className="font-semibold text-gray-900 mb-2">{tab.name}</h4>
                    <p className="text-gray-600 text-sm">
                      {tab.id === 'add-teachers' && 'Add new teachers to your school'}
                      {tab.id === 'add-students' && 'Register new students'}
                      {tab.id === 'questions' && 'View submitted questions from teachers'}
                      {tab.id === 'assign-exam' && 'Create and assign exams to students'}
                      {tab.id === 'results' && 'View and manage exam results'}
                      {tab.id === 'reports' && 'Generate comprehensive reports'}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        <div className='overflow-y-auto'>
          {activeTab === 'add-teachers' && <AddTeachers />}
        {activeTab === 'add-students' && <AddStudents />}
        {activeTab === 'questions' && <SubmittedQuestions />}
        {activeTab === 'assign-exam' && <AssignExam />}
        {activeTab === 'results' && <ViewResults />}
        {activeTab === 'reports' && <Reports />}
        {activeTab === 'sendmessages' && <SendMessagePage />}
        </div>

        
      </main>
    </div>
  )
}

export default SchoolDashboard