"use client"

import { useState,useEffect } from 'react'
import { fetchData, postData } from '@/api/api'

function AddTeachers() {
  const [teacherData, setTeacherData] = useState({
    email: '',
    name: '',
    subject: ''
  })
  const [teachers, setTeachers] = useState([
    { _id: 1, fullName: 'John Doe', email: 'john@school.com', subject: 'Mathematics', password: 'Generated', dateAdded: '2024-01-15' },
    { _id: 2, fullName: 'Sarah Johnson', email: 'sarah@school.com', subject: 'English', password: 'Generated', dateAdded: '2024-01-16' }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [isCredentialLoading, setIsCredentialLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
  const fetchTeachers = async () => {
    try {
      const response = await fetchData("/teachers/") // adjust if your endpoint is different
      setTeachers(response.data.teachers) // match the format returned by your controller
    } catch (error) {
      console.error("Failed to fetch teachers:", error)
      showToastMessage("Failed to load teachers")
    }
  }

  fetchTeachers()
}, [])


  const subjects = [
    'Mathematics', 'English Language', 'Physics', 'Chemistry', 'Biology',
    'Geography', 'History', 'Economics', 'Government', 'Literature',
    'Computer Science', 'Agricultural Science', 'Fine Arts', 'Music',
    'Physical Education', 'French', 'Arabic', 'Technical Drawing',
    'Home Economics', 'Business Studies', 'Civic Education'
  ]

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'
    let password = ''
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleChange = (e) => {
    setTeacherData({
      ...teacherData,
      [e.target.name]: e.target.value
    })
  }

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleSubmit = async(e) => {
    e.preventDefault()
    
    if (!teacherData.email || !teacherData.name || !teacherData.subject) {
      showToastMessage('Please fill in all fields')
      return
    }

    

    try {
      setIsLoading(true)
      const response  = await postData('/teachers/add', {
        fullName: teacherData.name,
        email: teacherData.email,
        subject: teacherData.subject,
        schoolId: "688d523c7e546d92d4a12892"
      })
      if (response.status === 201) {
        setIsLoading(false)
        console.log("Teacher added:", response.data.teacher)
        const newTeacher = {
          _id: response.data.teacher._id,
          fullName: response.data.teacher.fullName,
          email: response.data.teacher.email,
          subject: response.data.teacher.subject,
          password: 'Generated',
          dateAdded: new Date().toISOString().split('T')[0]
        }
        setTeachers([...teachers, newTeacher])
        setTeacherData({ email: '', name: '', subject: '' })
        setIsLoading(false)
        showToastMessage(`Teacher added successfully! Credentials sent to ${teacherData.email}`)
      }
      setIsLoading(false)
    } catch (error) {
      console.error("Error adding teacher:", error)
      showToastMessage("Failed to add teacher")
      setIsLoading(false)
      return
      
    }
  }

  const handleSendCredentials = async(teacherId) => {
    try {
      setIsCredentialLoading(true)
      const response = await postData(`/teachers/send-details/${teacherId}`,{})
      if (response.status === 200) {
        setIsCredentialLoading(false)
        showToastMessage("Credentials sent successfully!")
        console.log("Credentials sent successfully")
      } else {
        console.error("Failed to send credentials")
        showToastMessage("Failed to send credentials")
        return
      }
    } catch (error) {
      console.error("Error sending credentials:", error)
      showToastMessage("Failed to send credentials")
      return
      
    }
  }

  return (
    <div className="space-y-8">
      {/* Add Teacher Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Teacher</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Teacher Name</label>
              <input
                type="text"
                name="name"
                value={teacherData.name}
                onChange={handleChange}
                placeholder="Enter teacher's full name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={teacherData.email}
                onChange={handleChange}
                placeholder="teacher@email.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <select
              name="subject"
              value={teacherData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="">Select subject</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span className="text-blue-800 text-sm">A strong password will be auto-generated and sent to the teacher's email</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Adding Teacher...
              </div>
            ) : (
              'Add Teacher'
            )}
          </button>
        </form>
      </div>

      {/* Teachers List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Current Teachers ({teachers.length})</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Password</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date Added</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium text-gray-900">{teacher.fullName}</td>
                  <td className="py-4 px-4 text-gray-600">{teacher.email}</td>
                  <td className="py-4 px-4">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                      {teacher.subject}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                      {teacher.password}
                    </code>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{teacher.dateAdded}</td>
                  <td className="py-4 px-4">
                    <button
                    disabled={isCredentialLoading}
                      onClick={() => handleSendCredentials(teacher._id)}
                      className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700 transition-colors"
                    >
                      {isCredentialLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Sendind Credentials...
              </div>
            ) : (
              'Send Credentials'
            )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-slide-up">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  )
}

export default AddTeachers