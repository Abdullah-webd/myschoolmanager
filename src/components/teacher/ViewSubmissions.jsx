import { useState, useEffect } from 'react'

function ViewSubmissions() {
  const [submissions, setSubmissions] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [gradeData, setGradeData] = useState({ grade: '', feedback: '' })
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Dummy submissions data
  const dummySubmissions = [
    {
      id: 1,
      assignmentTitle: 'Chapter 5 Exercises',
      studentName: 'Michael Smith',
      studentEmail: 'michael@student.com',
      submittedDate: '2024-01-20',
      answer: 'I have completed all the exercises in Chapter 5. The quadratic equations were challenging but I managed to solve them using the formula method. For question 3, I used the factoring method as it seemed more appropriate. The graphs were drawn accurately with proper labeling of axes.',
      status: 'submitted',
      grade: null,
      feedback: null
    },
    {
      id: 2,
      assignmentTitle: 'Physics Lab Report',
      studentName: 'Jane Doe',
      studentEmail: 'jane@student.com',
      submittedDate: '2024-01-19',
      answer: 'Lab Report: Pendulum Motion\n\nObjective: To study the relationship between pendulum length and period.\n\nMethod: We used different string lengths and measured the time for 10 oscillations.\n\nResults: The period increases with the square root of length.\n\nConclusion: The experiment confirms the theoretical relationship T = 2π√(L/g).',
      status: 'graded',
      grade: 'A',
      feedback: 'Excellent work! Your methodology was sound and conclusions were well-supported by data.'
    },
    {
      id: 3,
      assignmentTitle: 'Essay on Photosynthesis',
      studentName: 'David Johnson',
      studentEmail: 'david@student.com',
      submittedDate: '2024-01-18',
      answer: 'Photosynthesis is the process by which plants convert light energy into chemical energy. It occurs in two main stages: light-dependent reactions and light-independent reactions (Calvin cycle). The process is crucial for life on Earth as it produces oxygen and glucose.',
      status: 'submitted',
      grade: null,
      feedback: null
    }
  ]

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Load submissions from localStorage or use dummy data
    const submissionsKey = `submissions_${user.email}`
    const stored = localStorage.getItem(submissionsKey)
    if (stored) {
      setSubmissions(JSON.parse(stored))
    } else {
      // Filter dummy submissions for current teacher's subject
      const teacherSubmissions = dummySubmissions.filter(sub => 
        sub.assignmentTitle.toLowerCase().includes(user.subject.toLowerCase()) ||
        user.subject === 'Mathematics' && sub.assignmentTitle.includes('Chapter') ||
        user.subject === 'Physics' && sub.assignmentTitle.includes('Physics') ||
        user.subject === 'Biology' && sub.assignmentTitle.includes('Photosynthesis')
      )
      setSubmissions(teacherSubmissions)
      localStorage.setItem(submissionsKey, JSON.stringify(teacherSubmissions))
    }
  }, [])

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleViewSubmission = (submission) => {
    setSelectedSubmission(submission)
    setGradeData({
      grade: submission.grade || '',
      feedback: submission.feedback || ''
    })
  }

  const handleGradeChange = (e) => {
    setGradeData({
      ...gradeData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmitGrade = () => {
    if (!gradeData.grade) {
      showToastMessage('Please enter a grade')
      return
    }

    const updatedSubmissions = submissions.map(sub => 
      sub.id === selectedSubmission.id 
        ? { 
            ...sub, 
            grade: gradeData.grade, 
            feedback: gradeData.feedback,
            status: 'graded',
            gradedDate: new Date().toISOString()
          }
        : sub
    )

    setSubmissions(updatedSubmissions)
    
    // Save to localStorage
    const submissionsKey = `submissions_${currentUser.email}`
    localStorage.setItem(submissionsKey, JSON.stringify(updatedSubmissions))

    setSelectedSubmission(null)
    setGradeData({ grade: '', feedback: '' })
    showToastMessage('Grade submitted successfully!')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800'
      case 'graded':
        return 'bg-green-100 text-green-800'
      case 'late':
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

  const filteredSubmissions = submissions.filter(sub => {
    if (filterStatus === 'all') return true
    return sub.status === filterStatus
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">View Submitted Assignments</h2>
        <p className="text-gray-600 mb-6">
          Review and grade assignments submitted by your {currentUser?.subject} students.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 4h6m-6 4h6m-7 4h8" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">Total Submissions</p>
                <p className="text-2xl font-bold text-blue-900">{submissions.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-yellow-800">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {submissions.filter(s => s.status === 'submitted').length}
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
                <p className="text-sm font-medium text-green-800">Graded</p>
                <p className="text-2xl font-bold text-green-900">
                  {submissions.filter(s => s.status === 'graded').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-purple-800">Average Grade</p>
                <p className="text-2xl font-bold text-purple-900">B+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
          >
            <option value="all">All Submissions</option>
            <option value="submitted">Pending Review</option>
            <option value="graded">Graded</option>
          </select>
        </div>
      </div>

      {/* Submissions List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Submissions ({filteredSubmissions.length})
        </h3>

        {filteredSubmissions.length > 0 ? (
          <div className="space-y-4">
            {filteredSubmissions.map((submission) => (
              <div key={submission.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">{submission.assignmentTitle}</h4>
                    <p className="text-gray-600 mb-2">Submitted by: <span className="font-medium">{submission.studentName}</span></p>
                    <p className="text-sm text-gray-500">Submitted on: {new Date(submission.submittedDate).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    {submission.grade && (
                      <span className={`text-xl font-bold ${getGradeColor(submission.grade)}`}>
                        {submission.grade}
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(submission.status)}`}>
                      {submission.status}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h5 className="font-medium text-gray-900 mb-2">Student Answer:</h5>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {submission.answer.length > 200 
                      ? `${submission.answer.substring(0, 200)}...` 
                      : submission.answer
                    }
                  </p>
                </div>

                {submission.feedback && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h5 className="font-medium text-gray-900 mb-2">Your Feedback:</h5>
                    <p className="text-gray-700">{submission.feedback}</p>
                  </div>
                )}

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleViewSubmission(submission)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {submission.status === 'graded' ? 'View Details' : 'Grade Assignment'}
                  </button>
                  <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                    Contact Student
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Submissions Found</h3>
            <p className="text-gray-600">
              {filterStatus === 'all' 
                ? 'No assignments have been submitted yet.' 
                : `No ${filterStatus} submissions found.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Grading Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Grade Assignment</h3>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{selectedSubmission.assignmentTitle}</h4>
                <p className="text-gray-600">Student: {selectedSubmission.studentName}</p>
                <p className="text-gray-600">Submitted: {new Date(selectedSubmission.submittedDate).toLocaleDateString()}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h5 className="font-semibold text-gray-900 mb-3">Student Answer:</h5>
                <p className="text-gray-700 whitespace-pre-wrap">{selectedSubmission.answer}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
                  <select
                    name="grade"
                    value={gradeData.grade}
                    onChange={handleGradeChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select grade</option>
                    <option value="A+">A+ (90-100%)</option>
                    <option value="A">A (80-89%)</option>
                    <option value="B+">B+ (75-79%)</option>
                    <option value="B">B (70-74%)</option>
                    <option value="C+">C+ (65-69%)</option>
                    <option value="C">C (60-64%)</option>
                    <option value="D">D (50-59%)</option>
                    <option value="F">F (Below 50%)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Feedback (Optional)</label>
                  <textarea
                    name="feedback"
                    value={gradeData.feedback}
                    onChange={handleGradeChange}
                    rows="4"
                    placeholder="Provide constructive feedback to help the student improve..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  ></textarea>
                </div>
              </div>

              <div className="flex space-x-4 mt-6">
                <button
                  onClick={handleSubmitGrade}
                  className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Submit Grade
                </button>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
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

export default ViewSubmissions