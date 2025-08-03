"use client"

import { useState } from 'react'

function SubmittedQuestions() {
  const [questions] = useState([
    {
      id: 1,
      title: 'Quadratic Equations',
      subject: 'Mathematics',
      type: 'Multiple Choice',
      teacher: 'John Doe',
      submittedDate: '2024-01-15',
      content: 'What is the solution to x² + 5x + 6 = 0?',
      options: ['x = -2, -3', 'x = 2, 3', 'x = -1, -6', 'x = 1, 6'],
      correctAnswer: 'x = -2, -3'
    },
    {
      id: 2,
      title: 'Photosynthesis Process',
      subject: 'Biology',
      type: 'Essay',
      teacher: 'Sarah Johnson',
      submittedDate: '2024-01-16',
      content: 'Explain the process of photosynthesis and its importance in the ecosystem.',
      options: null,
      correctAnswer: 'Detailed explanation expected covering light and dark reactions'
    },
    {
      id: 3,
      title: 'Newton\'s Laws',
      subject: 'Physics',
      type: 'True/False',
      teacher: 'David Wilson',
      submittedDate: '2024-01-17',
      content: 'Newton\'s first law states that an object at rest stays at rest unless acted upon by an external force.',
      options: ['True', 'False'],
      correctAnswer: 'True'
    },
    {
      id: 4,
      title: 'Chemical Bonding',
      subject: 'Chemistry',
      type: 'Multiple Choice',
      teacher: 'Mary Brown',
      submittedDate: '2024-01-18',
      content: 'Which type of bond is formed between sodium and chlorine in NaCl?',
      options: ['Covalent bond', 'Ionic bond', 'Metallic bond', 'Hydrogen bond'],
      correctAnswer: 'Ionic bond'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterSubject, setFilterSubject] = useState('')
  const [filterType, setFilterType] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const subjects = [...new Set(questions.map(q => q.subject))]
  const types = [...new Set(questions.map(q => q.type))]

  const filteredQuestions = questions.filter(question => {
    return (
      question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.content.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (filterSubject === '' || question.subject === filterSubject) &&
    (filterType === '' || question.type === filterType)
  })

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleCopyQuestion = (question) => {
    const questionText = `
Title: ${question.title}
Subject: ${question.subject}
Type: ${question.type}
Question: ${question.content}
${question.options ? `Options: ${question.options.join(', ')}` : ''}
Correct Answer: ${question.correctAnswer}
    `.trim()

    navigator.clipboard.writeText(questionText).then(() => {
      showToastMessage('Question copied to clipboard!')
    }).catch(() => {
      showToastMessage('Failed to copy question')
    })
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'Multiple Choice':
        return 'bg-blue-100 text-blue-800'
      case 'Essay':
        return 'bg-green-100 text-green-800'
      case 'True/False':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getSubjectColor = (subject) => {
    const colors = {
      'Mathematics': 'bg-purple-100 text-purple-800',
      'Biology': 'bg-green-100 text-green-800',
      'Physics': 'bg-blue-100 text-blue-800',
      'Chemistry': 'bg-red-100 text-red-800',
      'English': 'bg-indigo-100 text-indigo-800'
    }
    return colors[subject] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Submitted Questions</h2>
        
        {/* Filters */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Questions</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or content..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Subject</label>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-sm text-gray-600">
          Showing {filteredQuestions.length} of {questions.length} questions
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.map((question) => (
          <div key={question.id} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{question.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSubjectColor(question.subject)}`}>
                    {question.subject}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(question.type)}`}>
                    {question.type}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  Submitted by <span className="font-medium">{question.teacher}</span> on {question.submittedDate}
                </div>
              </div>
              
              <button
                onClick={() => handleCopyQuestion(question)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy</span>
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Question:</h4>
              <p className="text-gray-700">{question.content}</p>
            </div>

            {question.options && (
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Options:</h4>
                <ul className="space-y-1">
                  {question.options.map((option, index) => (
                    <li key={index} className="text-gray-700">
                      {String.fromCharCode(65 + index)}. {option}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Correct Answer:</h4>
              <p className="text-green-700 font-medium">{question.correctAnswer}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Questions Found</h3>
          <p className="text-gray-600">No questions match your current filters. Try adjusting your search criteria.</p>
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

export default SubmittedQuestions