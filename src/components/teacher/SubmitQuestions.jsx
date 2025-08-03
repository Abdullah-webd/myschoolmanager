import { useState, useEffect } from 'react'

function SubmitQuestions() {
  const [generatedQuestions, setGeneratedQuestions] = useState([])
  const [selectedQuestions, setSelectedQuestions] = useState([])
  const [submittedQuestions, setSubmittedQuestions] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Load generated questions
    const questionsKey = `generatedQuestions_${user.email}`
    const stored = localStorage.getItem(questionsKey)
    if (stored) {
      setGeneratedQuestions(JSON.parse(stored))
    }

    // Load submitted questions
    const submittedKey = `submittedQuestions_${user.email}`
    const submittedStored = localStorage.getItem(submittedKey)
    if (submittedStored) {
      setSubmittedQuestions(JSON.parse(submittedStored))
    }
  }, [])

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleQuestionSelect = (questionId) => {
    setSelectedQuestions(prev => {
      const isSelected = prev.includes(questionId)
      if (isSelected) {
        return prev.filter(id => id !== questionId)
      } else {
        return [...prev, questionId]
      }
    })
  }

  const handleSubmitQuestions = () => {
    if (selectedQuestions.length === 0) {
      showToastMessage('Please select at least one question to submit')
      return
    }

    setIsSubmitting(true)

    setTimeout(() => {
      // Get selected question objects
      const questionsToSubmit = generatedQuestions.filter(q => 
        selectedQuestions.includes(q.id)
      ).map(q => ({
        ...q,
        submittedAt: new Date().toISOString(),
        submittedBy: currentUser.name,
        status: 'submitted'
      }))

      // Add to submitted questions
      const newSubmitted = [...submittedQuestions, ...questionsToSubmit]
      setSubmittedQuestions(newSubmitted)

      // Save to localStorage
      const submittedKey = `submittedQuestions_${currentUser.email}`
      localStorage.setItem(submittedKey, JSON.stringify(newSubmitted))

      // Also add to school's question pool
      const schoolQuestionsKey = 'schoolQuestionPool'
      const schoolQuestions = JSON.parse(localStorage.getItem(schoolQuestionsKey) || '[]')
      const updatedSchoolQuestions = [...schoolQuestions, ...questionsToSubmit]
      localStorage.setItem(schoolQuestionsKey, JSON.stringify(updatedSchoolQuestions))

      // Remove submitted questions from generated list
      const remainingQuestions = generatedQuestions.filter(q => 
        !selectedQuestions.includes(q.id)
      )
      setGeneratedQuestions(remainingQuestions)

      // Update generated questions in localStorage
      const questionsKey = `generatedQuestions_${currentUser.email}`
      localStorage.setItem(questionsKey, JSON.stringify(remainingQuestions))

      // Clear selection
      setSelectedQuestions([])
      setIsSubmitting(false)
      
      showToastMessage(`${questionsToSubmit.length} question(s) submitted to school successfully!`)
    }, 1500)
  }

  const availableQuestions = generatedQuestions.filter(q => 
    !submittedQuestions.some(sq => sq.id === q.id)
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Submit Questions to School</h2>
        <p className="text-gray-600 mb-6">
          Select questions from your generated collection to submit to the school's question pool for use in exams.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">Available Questions</p>
                <p className="text-2xl font-bold text-blue-900">{availableQuestions.length}</p>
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
                <p className="text-sm font-medium text-green-800">Submitted Questions</p>
                <p className="text-2xl font-bold text-green-900">{submittedQuestions.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 4h6m-6 4h6m-7 4h8" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-purple-800">Selected for Submission</p>
                <p className="text-2xl font-bold text-purple-900">{selectedQuestions.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        {selectedQuestions.length > 0 && (
          <div className="mt-6">
            <button
              onClick={handleSubmitQuestions}
              disabled={isSubmitting}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </div>
              ) : (
                `Submit ${selectedQuestions.length} Question(s) to School`
              )}
            </button>
          </div>
        )}
      </div>

      {/* Available Questions for Submission */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Available Questions for Submission ({availableQuestions.length})
        </h3>

        {availableQuestions.length > 0 ? (
          <div className="space-y-4">
            {availableQuestions.map((question) => (
              <div
                key={question.id}
                className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                  selectedQuestions.includes(question.id)
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleQuestionSelect(question.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      selectedQuestions.includes(question.id)
                        ? 'border-green-500 bg-green-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedQuestions.includes(question.id) && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      question.type === 'objective' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {question.type === 'objective' ? 'Objective' : 'Theory'}
                    </span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {question.subject}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Question:</h4>
                  <p className="text-gray-700">{question.question}</p>
                </div>

                {question.type === 'objective' && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Options:</h4>
                    <ul className="space-y-1">
                      {question.options.map((option, index) => (
                        <li key={index} className={`text-gray-700 ${
                          index === question.correctAnswerIndex ? 'font-semibold text-green-700' : ''
                        }`}>
                          {String.fromCharCode(65 + index)}. {option}
                          {index === question.correctAnswerIndex && ' ✓'}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📤</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Questions Available</h3>
            <p className="text-gray-600 mb-4">
              You don't have any questions available for submission. Create some questions first.
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Create Questions
            </button>
          </div>
        )}
      </div>

      {/* Previously Submitted Questions */}
      {submittedQuestions.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Previously Submitted Questions ({submittedQuestions.length})
          </h3>
          
          <div className="space-y-4">
            {submittedQuestions.map((question) => (
              <div key={question.id} className="border border-green-200 bg-green-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      question.type === 'objective' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {question.type === 'objective' ? 'Objective' : 'Theory'}
                    </span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {question.subject}
                    </span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      ✓ Submitted
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Submitted on {new Date(question.submittedAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Question:</h4>
                  <p className="text-gray-700">{question.question}</p>
                </div>
              </div>
            ))}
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

export default SubmitQuestions