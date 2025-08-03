import { useState, useEffect } from 'react'

function AssignAssignments() {
  const [assignmentData, setAssignmentData] = useState({
    title: '',
    description: '',
    duration: '',
    selectedStudents: []
  })
  const [myStudents, setMyStudents] = useState([])
  const [assignedAssignments, setAssignedAssignments] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showStudentSelector, setShowStudentSelector] = useState(false)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Load assigned students
    const studentsKey = `assignedStudents_${user.email}`
    const studentsStored = localStorage.getItem(studentsKey)
    if (studentsStored) {
      setMyStudents(JSON.parse(studentsStored))
    }

    // Load assigned assignments
    const assignmentsKey = `assignedAssignments_${user.email}`
    const assignmentsStored = localStorage.getItem(assignmentsKey)
    if (assignmentsStored) {
      setAssignedAssignments(JSON.parse(assignmentsStored))
    }
  }, [])

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleChange = (e) => {
    setAssignmentData({
      ...assignmentData,
      [e.target.name]: e.target.value
    })
  }

  const handleStudentSelect = (student) => {
    setAssignmentData(prev => ({
      ...prev,
      selectedStudents: prev.selectedStudents.some(s => s.id === student.id)
        ? prev.selectedStudents.filter(s => s.id !== student.id)
        : [...prev.selectedStudents, student]
    }))
  }

  const handleSelectAllStudents = () => {
    setAssignmentData(prev => ({
      ...prev,
      selectedStudents: prev.selectedStudents.length === myStudents.length ? [] : [...myStudents]
    }))
  }

  const handleAssignAssignment = () => {
    if (!assignmentData.title.trim()) {
      showToastMessage('Please enter assignment title')
      return
    }
    if (!assignmentData.description.trim()) {
      showToastMessage('Please enter assignment description')
      return
    }
    if (!assignmentData.duration) {
      showToastMessage('Please select assignment duration')
      return
    }
    if (assignmentData.selectedStudents.length === 0) {
      showToastMessage('Please select at least one student')
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const newAssignment = {
        id: Date.now(),
        title: assignmentData.title,
        description: assignmentData.description,
        duration: assignmentData.duration,
        subject: currentUser.subject,
        teacher: currentUser.name,
        teacherEmail: currentUser.email,
        students: assignmentData.selectedStudents,
        assignedDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + parseInt(assignmentData.duration) * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      }

      // Add to assigned assignments
      const updatedAssignments = [newAssignment, ...assignedAssignments]
      setAssignedAssignments(updatedAssignments)

      // Save to localStorage
      const assignmentsKey = `assignedAssignments_${currentUser.email}`
      localStorage.setItem(assignmentsKey, JSON.stringify(updatedAssignments))

      // Also save to student assignments pool
      const studentAssignmentsKey = 'studentAssignments'
      const studentAssignments = JSON.parse(localStorage.getItem(studentAssignmentsKey) || '[]')
      const updatedStudentAssignments = [newAssignment, ...studentAssignments]
      localStorage.setItem(studentAssignmentsKey, JSON.stringify(updatedStudentAssignments))

      // Reset form
      setAssignmentData({
        title: '',
        description: '',
        duration: '',
        selectedStudents: []
      })
      setShowStudentSelector(false)
      setIsLoading(false)

      showToastMessage(`Assignment "${newAssignment.title}" assigned to ${newAssignment.students.length} student(s)`)
    }, 1500)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Assign Assignments</h2>
        <p className="text-gray-600 mb-6">
          Create and assign homework or projects to your {currentUser?.subject} students.
        </p>

        {/* Assignment Form */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Title</label>
            <input
              type="text"
              name="title"
              value={assignmentData.title}
              onChange={handleChange}
              placeholder="e.g., Chapter 5 Exercises"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              name="description"
              value={assignmentData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe the assignment, requirements, and any special instructions..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Days)</label>
            <select
              name="duration"
              value={assignmentData.duration}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="">Select duration</option>
              <option value="1">1 day</option>
              <option value="3">3 days</option>
              <option value="7">1 week</option>
              <option value="14">2 weeks</option>
              <option value="21">3 weeks</option>
              <option value="30">1 month</option>
            </select>
          </div>

          {/* Student Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assign to Students ({assignmentData.selectedStudents.length} selected)
            </label>
            
            {myStudents.length > 0 ? (
              <div>
                <button
                  type="button"
                  onClick={() => setShowStudentSelector(!showStudentSelector)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-left hover:border-gray-300 transition-colors"
                >
                  {assignmentData.selectedStudents.length === 0 
                    ? 'Select students...' 
                    : `${assignmentData.selectedStudents.length} student(s) selected`
                  }
                </button>

                {showStudentSelector && (
                  <div className="mt-4 border border-gray-200 rounded-lg p-4 max-h-64 overflow-y-auto">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-medium text-gray-900">Select Students</span>
                      <button
                        type="button"
                        onClick={handleSelectAllStudents}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        {assignmentData.selectedStudents.length === myStudents.length ? 'Deselect All' : 'Select All'}
                      </button>
                    </div>
                    
                    <div className="space-y-2">
                      {myStudents.map((student) => (
                        <label key={student.id} className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={assignmentData.selectedStudents.some(s => s.id === student.id)}
                            onChange={() => handleStudentSelect(student)}
                            className="sr-only"
                          />
                          <div className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center ${
                            assignmentData.selectedStudents.some(s => s.id === student.id)
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-gray-300'
                          }`}>
                            {assignmentData.selectedStudents.some(s => s.id === student.id) && (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <span className="font-medium text-gray-900">{student.name}</span>
                            <span className="text-gray-600 text-sm ml-2">({student.class})</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-600">No students assigned to your subject yet.</p>
                <button className="mt-2 text-blue-600 hover:text-blue-800 font-medium">
                  Assign Students First
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleAssignAssignment}
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Assigning...
              </div>
            ) : (
              'Assign Assignment'
            )}
          </button>
        </div>
      </div>

      {/* Assigned Assignments List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Assigned Assignments ({assignedAssignments.length})
        </h3>

        {assignedAssignments.length > 0 ? (
          <div className="space-y-6">
            {assignedAssignments.map((assignment) => (
              <div key={assignment.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{assignment.title}</h4>
                    <p className="text-gray-600 mb-3">{assignment.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>📅 Assigned: {new Date(assignment.assignedDate).toLocaleDateString()}</span>
                      <span>⏰ Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      <span>👥 {assignment.students.length} student(s)</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(assignment.status)}`}>
                    {assignment.status}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-2">Assigned to:</h5>
                  <div className="flex flex-wrap gap-2">
                    {assignment.students.map((student) => (
                      <span key={student.id} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {student.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Assignments Created</h3>
            <p className="text-gray-600">Create your first assignment using the form above.</p>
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

export default AssignAssignments