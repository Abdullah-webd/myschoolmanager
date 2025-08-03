"use client"

import { useState } from 'react'

function AssignExam() {
  const [examData, setExamData] = useState({
    questionId: '',
    examTitle: '',
    duration: '',
    studentEmail: '',
    instructions: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const questions = [
    { id: 1, title: 'Quadratic Equations', subject: 'Mathematics', type: 'Multiple Choice' },
    { id: 2, title: 'Photosynthesis Process', subject: 'Biology', type: 'Essay' },
    { id: 3, title: 'Newton\'s Laws', subject: 'Physics', type: 'True/False' },
    { id: 4, title: 'Chemical Bonding', subject: 'Chemistry', type: 'Multiple Choice' }
  ]

  const [assignedExams, setAssignedExams] = useState([
    {
      id: 1,
      examTitle: 'Mathematics Mid-term',
      questionTitle: 'Quadratic Equations',
      subject: 'Mathematics',
      studentEmail: 'student1@school.com',
      duration: '60',
      assignedDate: '2024-01-15',
      status: 'Pending'
    },
    {
      id: 2,
      examTitle: 'Biology Quiz',
      questionTitle: 'Photosynthesis Process',
      subject: 'Biology',
      studentEmail: 'student2@school.com',
      duration: '45',
      assignedDate: '2024-01-16',
      status: 'Completed'
    }
  ])

  const handleChange = (e) => {
    setExamData({
      ...examData,
      [e.target.name]: e.target.value
    })
  }

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!examData.questionId || !examData.examTitle || !examData.duration || !examData.studentEmail) {
      showToastMessage('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const selectedQuestion = questions.find(q => q.id === parseInt(examData.questionId))
      const newExam = {
        id: assignedExams.length + 1,
        examTitle: examData.examTitle,
        questionTitle: selectedQuestion.title,
        subject: selectedQuestion.subject,
        studentEmail: examData.studentEmail,
        duration: examData.duration,
        assignedDate: new Date().toISOString().split('T')[0],
        status: 'Pending'
      }

      setAssignedExams([...assignedExams, newExam])
      setExamData({
        questionId: '',
        examTitle: '',
        duration: '',
        studentEmail: '',
        instructions: ''
      })
      setIsLoading(false)
      showToastMessage(`Exam "${examData.examTitle}" assigned successfully to ${examData.studentEmail}`)
    }, 1500)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'Completed':
        return 'bg-green-100 text-green-800'
      case 'In Progress':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Assign Exam Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Assign New Exam</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Question</label>
              <select
                name="questionId"
                value={examData.questionId}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              >
                <option value="">Choose a question</option>
                {questions.map(question => (
                  <option key={question.id} value={question.id}>
                    {question.title} ({question.subject} - {question.type})
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exam Title</label>
              <input
                type="text"
                name="examTitle"
                value={examData.examTitle}
                onChange={handleChange}
                placeholder="e.g., Mathematics Mid-term Exam"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
              <select
                name="duration"
                value={examData.duration}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              >
                <option value="">Select duration</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
                <option value="120">2 hours</option>
                <option value="180">3 hours</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Student Email</label>
              <input
                type="email"
                name="studentEmail"
                value={examData.studentEmail}
                onChange={handleChange}
                placeholder="student@school.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions (Optional)</label>
            <textarea
              name="instructions"
              value={examData.instructions}
              onChange={handleChange}
              rows="3"
              placeholder="Any special instructions for the student..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            ></textarea>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span className="text-blue-800 text-sm">The student will receive an email notification with exam details and access link</span>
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
                Assigning Exam...
              </div>
            ) : (
              'Assign Exam'
            )}
          </button>
        </form>
      </div>

      {/* Assigned Exams List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Assigned Exams ({assignedExams.length})</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Exam Title</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Question</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Student</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Assigned Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignedExams.map((exam) => (
                <tr key={exam.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium text-gray-900">{exam.examTitle}</td>
                  <td className="py-4 px-4 text-gray-600">{exam.questionTitle}</td>
                  <td className="py-4 px-4">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                      {exam.subject}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{exam.studentEmail}</td>
                  <td className="py-4 px-4 text-gray-600">{exam.duration} min</td>
                  <td className="py-4 px-4 text-gray-600">{exam.assignedDate}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-sm font-medium ${getStatusColor(exam.status)}`}>
                      {exam.status}
                    </span>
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

export default AssignExam