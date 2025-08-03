"use client"

import { useState } from 'react'

function ViewResults() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const [results] = useState([
    {
      id: 1,
      studentName: 'Michael Smith',
      studentEmail: 'michael@student.com',
      parentEmail: 'parent1@email.com',
      class: 'Grade 10A',
      totalScore: 85,
      examDate: '2024-01-15',
      subjects: {
        'Mathematics': 90,
        'Physics': 85,
        'Chemistry': 80,
        'Biology': 85,
        'English': 88
      }
    },
    {
      id: 2,
      studentName: 'Jane Doe',
      studentEmail: 'jane@student.com',
      parentEmail: 'parent2@email.com',
      class: 'Grade 11B',
      totalScore: 92,
      examDate: '2024-01-16',
      subjects: {
        'Mathematics': 95,
        'Physics': 90,
        'Chemistry': 88,
        'Biology': 94,
        'English': 93
      }
    },
    {
      id: 3,
      studentName: 'David Johnson',
      studentEmail: 'david@student.com',
      parentEmail: 'parent3@email.com',
      class: 'Grade 10A',
      totalScore: 78,
      examDate: '2024-01-17',
      subjects: {
        'Mathematics': 75,
        'Physics': 80,
        'Chemistry': 76,
        'Biology': 82,
        'English': 77
      }
    },
    {
      id: 4,
      studentName: 'Sarah Wilson',
      studentEmail: 'sarah@student.com',
      parentEmail: 'parent4@email.com',
      class: 'Grade 11B',
      totalScore: 88,
      examDate: '2024-01-18',
      subjects: {
        'Mathematics': 92,
        'Physics': 86,
        'Chemistry': 85,
        'Biology': 90,
        'English': 87
      }
    }
  ])

  const filteredResults = results.filter(result =>
    result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    result.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleViewDetails = (student) => {
    setSelectedStudent(student)
  }

  const handleSendResult = (student) => {
    showToastMessage(`Result sent to ${student.parentEmail}`)
  }

  const handleDownloadAndSend = () => {
    showToastMessage('Term results downloaded and sent to all parents successfully!')
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-blue-600 bg-blue-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getGrade = (score) => {
    if (score >= 90) return 'A'
    if (score >= 80) return 'B'
    if (score >= 70) return 'C'
    if (score >= 60) return 'D'
    return 'F'
  }

  return (
    <div className="space-y-8">
      {/* Header and Search */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Student Results</h2>
          <button
            onClick={handleDownloadAndSend}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download & Send Term Results</span>
          </button>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Search Students</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>

        <div className="text-sm text-gray-600">
          Showing {filteredResults.length} of {results.length} students
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Student Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Class</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Total Score</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Grade</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Exam Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.map((student) => (
                <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium text-gray-900">{student.studentName}</td>
                  <td className="py-4 px-4 text-gray-600">{student.studentEmail}</td>
                  <td className="py-4 px-4">
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                      {student.class}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getScoreColor(student.totalScore)}`}>
                      {student.totalScore}%
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-lg text-gray-900">{getGrade(student.totalScore)}</span>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{student.examDate}</td>
                  <td className="py-4 px-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewDetails(student)}
                        className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => handleSendResult(student)}
                        className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700 transition-colors"
                      >
                        Send to Parent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Subject Breakdown</h3>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{selectedStudent.studentName}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>Email: {selectedStudent.studentEmail}</div>
                  <div>Class: {selectedStudent.class}</div>
                  <div>Parent: {selectedStudent.parentEmail}</div>
                  <div>Exam Date: {selectedStudent.examDate}</div>
                </div>
              </div>

              <div className="space-y-4">
                <h5 className="font-semibold text-gray-900">Subject Scores:</h5>
                {Object.entries(selectedStudent.subjects).map(([subject, score]) => (
                  <div key={subject} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{subject}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${getScoreColor(score)}`}>
                        {score}%
                      </span>
                      <span className="font-bold text-gray-900 w-8">{getGrade(score)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Overall Average:</span>
                  <span className={`px-4 py-2 rounded-full text-lg font-bold ${getScoreColor(selectedStudent.totalScore)}`}>
                    {selectedStudent.totalScore}% ({getGrade(selectedStudent.totalScore)})
                  </span>
                </div>
              </div>

              <div className="mt-6 flex space-x-4">
                <button
                  onClick={() => handleSendResult(selectedStudent)}
                  className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Send Result to Parent
                </button>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {filteredResults.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Results Found</h3>
          <p className="text-gray-600">No student results match your search criteria.</p>
        </div>
      )}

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

export default ViewResults