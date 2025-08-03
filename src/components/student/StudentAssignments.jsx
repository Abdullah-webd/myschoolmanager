import { useState, useEffect } from 'react'

function StudentAssignments() {
  const [assignments, setAssignments] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [answer, setAnswer] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Dummy assignments data
  const dummyAssignments = [
    {
      id: 1,
      title: 'Chapter 5 Exercises',
      description: 'Complete all exercises from Chapter 5: Quadratic Equations. Show all working steps and provide clear explanations for each solution.',
      subject: 'Mathematics',
      teacher: 'John Doe',
      assignedDate: '2024-01-15',
      dueDate: '2024-01-22',
      status: 'pending',
      duration: '7 days'
    },
    {
      id: 2,
      title: 'Physics Lab Report',
      description: 'Write a comprehensive lab report on the pendulum motion experiment. Include methodology, observations, calculations, and conclusions.',
      subject: 'Physics',
      teacher: 'Sarah Johnson',
      assignedDate: '2024-01-10',
      dueDate: '2024-01-20',
      status: 'submitted',
      submittedDate: '2024-01-19',
      grade: 'A',
      feedback: 'Excellent work! Your methodology was sound and conclusions were well-supported by data.',
      studentAnswer: 'Lab Report: Pendulum Motion\n\nObjective: To study the relationship between pendulum length and period...'
    },
    {
      id: 3,
      title: 'Essay on Photosynthesis',
      description: 'Write a 500-word essay explaining the process of photosynthesis, its importance in ecosystems, and its role in the carbon cycle.',
      subject: 'Biology',
      teacher: 'David Wilson',
      assignedDate: '2024-01-12',
      dueDate: '2024-01-19',
      status: 'graded',
      submittedDate: '2024-01-18',
      grade: 'B+',
      feedback: 'Good understanding of the topic. Consider adding more details about the light-dependent reactions.',
      studentAnswer: 'Photosynthesis is the process by which plants convert light energy into chemical energy...'
    }
  ]

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Load assignments from localStorage or use dummy data
    const assignmentsKey = `studentAssignments_${user.email}`
    const stored = localStorage.getItem(assignmentsKey)
    if (stored) {
      setAssignments(JSON.parse(stored))
    } else {
      setAssignments(dummyAssignments)
      localStorage.setItem(assignmentsKey, JSON.stringify(dummyAssignments))
    }
  }, [])

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleOpenAssignment = (assignment) => {
    setSelectedAssignment(assignment)
    setAnswer(assignment.studentAnswer || '')
  }

  const handleSubmitAssignment = () => {
    if (!answer.trim()) {
      showToastMessage('Please provide an answer before submitting')
      return
    }

    const updatedAssignments = assignments.map(assignment => 
      assignment.id === selectedAssignment.id 
        ? { 
            ...assignment, 
            status: 'submitted',
            submittedDate: new Date().toISOString(),
            studentAnswer: answer
          }
        : assignment
    )

    setAssignments(updatedAssignments)
    
    // Save to localStorage
    const assignmentsKey = `studentAssignments_${currentUser.email}`
    localStorage.setItem(assignmentsKey, JSON.stringify(updatedAssignments))

    setSelectedAssignment(null)
    setAnswer('')
    showToastMessage('Assignment submitted successfully!')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'submitted':
        return 'bg-blue-100 text-blue-800'
      case 'graded':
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

  const isOverdue = (dueDate, status) => {
    return status === 'pending' && new Date(dueDate) < new Date()
  }

  const filteredAssignments = assignments.filter(assignment => {
    if (filterStatus === 'all') return true
    if (filterStatus === 'overdue') return isOverdue(assignment.dueDate, assignment.status)
    return assignment.status === filterStatus
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">My Assignments</h2>
        <p className="text-gray-600 mb-6">
          View, complete, and submit your homework assignments. Check feedback from your teachers.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-yellow-800">Pending</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {assignments.filter(a => a.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">Submitted</p>
                <p className="text-2xl font-bold text-blue-900">
                  {assignments.filter(a => a.status === 'submitted').length}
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
                  {assignments.filter(a => a.status === 'graded').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-red-800">Overdue</p>
                <p className="text-2xl font-bold text-red-900">
                  {assignments.filter(a => isOverdue(a.dueDate, a.status)).length}
                </p>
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
            <option value="all">All Assignments</option>
            <option value="pending">Pending</option>
            <option value="submitted">Submitted</option>
            <option value="graded">Graded</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Assignments ({filteredAssignments.length})
        </h3>

        {filteredAssignments.length > 0 ? (
          <div className="space-y-6">
            {filteredAssignments.map((assignment) => (
              <div key={assignment.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{assignment.title}</h4>
                    <p className="text-gray-600 mb-3">{assignment.description}</p>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>📚 Subject: {assignment.subject}</p>
                      <p>👨‍🏫 Teacher: {assignment.teacher}</p>
                      <p>📅 Assigned: {new Date(assignment.assignedDate).toLocaleDateString()}</p>
                      <p className={isOverdue(assignment.dueDate, assignment.status) ? 'text-red-600 font-semibold' : ''}>
                        ⏰ Due: {new Date(assignment.dueDate).toLocaleDateString()}
                        {isOverdue(assignment.dueDate, assignment.status) && ' (OVERDUE)'}
                      </p>
                      {assignment.submittedDate && (
                        <p>✅ Submitted: {new Date(assignment.submittedDate).toLocaleDateString()}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {assignment.grade && (
                      <span className={`text-2xl font-bold ${getGradeColor(assignment.grade)}`}>
                        {assignment.grade}
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      isOverdue(assignment.dueDate, assignment.status) 
                        ? 'bg-red-100 text-red-800' 
                        : getStatusColor(assignment.status)
                    }`}>
                      {isOverdue(assignment.dueDate, assignment.status) ? 'overdue' : assignment.status}
                    </span>
                  </div>
                </div>

                {assignment.feedback && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h5 className="font-semibold text-blue-900 mb-2">Teacher Feedback:</h5>
                    <p className="text-blue-800">{assignment.feedback}</p>
                  </div>
                )}

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleOpenAssignment(assignment)}
                    className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                      assignment.status === 'pending'
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-600 text-white hover:bg-gray-700'
                    }`}
                  >
                    {assignment.status === 'pending' ? 'Complete Assignment' : 'View Assignment'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Assignments Found</h3>
            <p className="text-gray-600">
              {filterStatus === 'all' 
                ? 'You don\'t have any assignments at the moment.' 
                : `No ${filterStatus} assignments found.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Assignment Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">{selectedAssignment.title}</h3>
                <button
                  onClick={() => setSelectedAssignment(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                  <p>📚 Subject: {selectedAssignment.subject}</p>
                  <p>👨‍🏫 Teacher: {selectedAssignment.teacher}</p>
                  <p>📅 Due: {new Date(selectedAssignment.dueDate).toLocaleDateString()}</p>
                  <p>⏱️ Duration: {selectedAssignment.duration}</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Assignment Description:</h4>
                  <p className="text-gray-700 leading-relaxed">{selectedAssignment.description}</p>
                </div>
              </div>

              {selectedAssignment.status === 'pending' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Answer:</label>
                    <textarea
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      rows="10"
                      placeholder="Type your answer here..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    ></textarea>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={handleSubmitAssignment}
                      className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      Submit Assignment
                    </button>
                    <button
                      onClick={() => setSelectedAssignment(null)}
                      className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                    >
                      Save Draft & Close
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Your Submitted Answer:</h4>
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedAssignment.studentAnswer}</p>
                  </div>

                  {selectedAssignment.feedback && (
                    <div className="bg-blue-50 rounded-lg p-6">
                      <h4 className="font-semibold text-blue-900 mb-3">Teacher Feedback:</h4>
                      <p className="text-blue-800">{selectedAssignment.feedback}</p>
                    </div>
                  )}

                  <button
                    onClick={() => setSelectedAssignment(null)}
                    className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              )}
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

export default StudentAssignments