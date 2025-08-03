import { useState, useEffect } from 'react'

function AssignedExams() {
  const [assignedExams, setAssignedExams] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [activeExam, setActiveExam] = useState(null)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [selectedOption, setSelectedOption] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  // Dummy exam data
  const dummyExams = [
    {
      id: 1,
      title: 'Mathematics Mid-term',
      subject: 'Mathematics',
      teacher: 'John Doe',
      duration: 60, // minutes
      assignedDate: '2024-01-15',
      dueDate: '2024-01-25',
      status: 'pending',
      question: {
        type: 'objective',
        text: 'What is the solution to the equation x² + 5x + 6 = 0?',
        options: ['x = -2, -3', 'x = 2, 3', 'x = -1, -6', 'x = 1, 6'],
        correctAnswer: 0
      }
    },
    {
      id: 2,
      title: 'Biology Quiz',
      subject: 'Biology',
      teacher: 'Sarah Johnson',
      duration: 45,
      assignedDate: '2024-01-16',
      dueDate: '2024-01-26',
      status: 'pending',
      question: {
        type: 'theory',
        text: 'Explain the process of photosynthesis and its importance in the ecosystem.',
        correctAnswer: 'Photosynthesis is the process by which plants convert light energy into chemical energy...'
      }
    },
    {
      id: 3,
      title: 'Physics Test',
      subject: 'Physics',
      teacher: 'David Wilson',
      duration: 90,
      assignedDate: '2024-01-10',
      dueDate: '2024-01-20',
      status: 'completed',
      grade: 'A',
      score: 85,
      question: {
        type: 'objective',
        text: 'What is Newton\'s first law of motion?',
        options: ['F = ma', 'An object at rest stays at rest', 'E = mc²', 'v = u + at'],
        correctAnswer: 1
      }
    }
  ]

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Load assigned exams from localStorage or use dummy data
    const examsKey = `assignedExams_${user.email}`
    const stored = localStorage.getItem(examsKey)
    if (stored) {
      setAssignedExams(JSON.parse(stored))
    } else {
      setAssignedExams(dummyExams)
      localStorage.setItem(examsKey, JSON.stringify(dummyExams))
    }
  }, [])

  useEffect(() => {
    let interval = null
    if (activeExam && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            handleSubmitExam(true) // Auto-submit when time runs out
            return 0
          }
          return time - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [activeExam, timeRemaining])

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleStartExam = (exam) => {
    setActiveExam(exam)
    setTimeRemaining(exam.duration * 60) // Convert minutes to seconds
    setCurrentAnswer('')
    setSelectedOption('')
  }

  const handleSubmitExam = (autoSubmit = false) => {
    if (!autoSubmit && !currentAnswer && !selectedOption) {
      showToastMessage('Please provide an answer before submitting')
      return
    }

    // Calculate grade (dummy logic)
    let grade = 'C'
    let score = 70

    if (activeExam.question.type === 'objective') {
      const correctIndex = activeExam.question.correctAnswer
      if (parseInt(selectedOption) === correctIndex) {
        grade = 'A'
        score = 95
      } else {
        grade = 'D'
        score = 45
      }
    } else {
      // For theory questions, give a random grade
      const grades = ['A', 'B', 'C']
      grade = grades[Math.floor(Math.random() * grades.length)]
      score = grade === 'A' ? 90 : grade === 'B' ? 80 : 70
    }

    // Update exam status
    const updatedExams = assignedExams.map(exam => 
      exam.id === activeExam.id 
        ? { 
            ...exam, 
            status: 'completed', 
            grade, 
            score,
            completedDate: new Date().toISOString(),
            studentAnswer: activeExam.question.type === 'objective' ? selectedOption : currentAnswer
          }
        : exam
    )

    setAssignedExams(updatedExams)
    
    // Save to localStorage
    const examsKey = `assignedExams_${currentUser.email}`
    localStorage.setItem(examsKey, JSON.stringify(updatedExams))

    setActiveExam(null)
    setTimeRemaining(0)
    setCurrentAnswer('')
    setSelectedOption('')

    if (autoSubmit) {
      showToastMessage('Time up! Exam submitted automatically.')
    } else {
      showToastMessage(`Exam submitted successfully! Grade: ${grade}`)
    }
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getGradeColor = (grade) => {
    if (['A', 'A+'].includes(grade)) return 'text-green-600'
    if (['B', 'B+'].includes(grade)) return 'text-blue-600'
    if (['C', 'C+'].includes(grade)) return 'text-yellow-600'
    return 'text-red-600'
  }

  // If exam is active, show exam interface
  if (activeExam) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Exam Header */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{activeExam.title}</h2>
                <p className="text-gray-600">{activeExam.subject} • {activeExam.teacher}</p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${timeRemaining < 300 ? 'text-red-600' : 'text-blue-600'}`}>
                  {formatTime(timeRemaining)}
                </div>
                <p className="text-sm text-gray-600">Time Remaining</p>
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Question:</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{activeExam.question.text}</p>
            </div>

            {activeExam.question.type === 'objective' ? (
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Select your answer:</h4>
                {activeExam.question.options.map((option, index) => (
                  <label key={index} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="examAnswer"
                      value={index}
                      checked={selectedOption === index.toString()}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedOption === index.toString()
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedOption === index.toString() && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-gray-700">{String.fromCharCode(65 + index)}. {option}</span>
                  </label>
                ))}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Answer:</label>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  rows="10"
                  placeholder="Type your answer here..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                ></textarea>
              </div>
            )}

            <div className="flex space-x-4 mt-8">
              <button
                onClick={() => handleSubmitExam()}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Submit Exam
              </button>
              <button
                onClick={() => {
                  setActiveExam(null)
                  setTimeRemaining(0)
                  setCurrentAnswer('')
                  setSelectedOption('')
                }}
                className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Exit (Progress Lost)
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Assigned Exams</h2>
        <p className="text-gray-600 mb-6">
          View and take your assigned online examinations. Make sure you have a stable internet connection before starting.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-yellow-800">Pending Exams</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {assignedExams.filter(e => e.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Completed</p>
                <p className="text-2xl font-bold text-green-900">
                  {assignedExams.filter(e => e.status === 'completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">Average Score</p>
                <p className="text-2xl font-bold text-blue-900">
                  {assignedExams.filter(e => e.score).length > 0 
                    ? Math.round(assignedExams.filter(e => e.score).reduce((acc, e) => acc + e.score, 0) / assignedExams.filter(e => e.score).length)
                    : 0}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exams List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Your Exams ({assignedExams.length})
        </h3>

        {assignedExams.length > 0 ? (
          <div className="space-y-6">
            {assignedExams.map((exam) => (
              <div key={exam.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{exam.title}</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>📚 Subject: {exam.subject}</p>
                      <p>👨‍🏫 Teacher: {exam.teacher}</p>
                      <p>⏱️ Duration: {exam.duration} minutes</p>
                      <p>📅 Due: {new Date(exam.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {exam.grade && (
                      <span className={`text-2xl font-bold ${getGradeColor(exam.grade)}`}>
                        {exam.grade}
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(exam.status)}`}>
                      {exam.status}
                    </span>
                  </div>
                </div>

                {exam.status === 'completed' && (
                  <div className="bg-green-50 rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-green-800">Completed on {new Date(exam.completedDate).toLocaleDateString()}</span>
                      <span className="text-green-700 font-semibold">Score: {exam.score}%</span>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3">
                  {exam.status === 'pending' ? (
                    <button
                      onClick={() => handleStartExam(exam)}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Start Exam
                    </button>
                  ) : (
                    <button className="bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
                      View Results
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Exams Assigned</h3>
            <p className="text-gray-600">You don't have any exams assigned at the moment.</p>
          </div>
        )}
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

export default AssignedExams