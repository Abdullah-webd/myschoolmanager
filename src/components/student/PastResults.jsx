import { useState, useEffect } from 'react'

function PastResults() {
  const [results, setResults] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [selectedResult, setSelectedResult] = useState(null)
  const [filterSubject, setFilterSubject] = useState('all')

  // Dummy results data
  const dummyResults = [
    {
      id: 1,
      examTitle: 'Mathematics Mid-term',
      subject: 'Mathematics',
      teacher: 'John Doe',
      examDate: '2024-01-15',
      score: 85,
      grade: 'A',
      totalQuestions: 20,
      correctAnswers: 17,
      timeSpent: '45 minutes',
      comments: 'Excellent work on algebraic equations. Need to improve on geometry problems.',
      breakdown: {
        'Algebra': { score: 95, total: 100 },
        'Geometry': { score: 75, total: 100 },
        'Trigonometry': { score: 85, total: 100 }
      }
    },
    {
      id: 2,
      examTitle: 'Biology Quiz',
      subject: 'Biology',
      teacher: 'Sarah Johnson',
      examDate: '2024-01-12',
      score: 92,
      grade: 'A',
      totalQuestions: 15,
      correctAnswers: 14,
      timeSpent: '30 minutes',
      comments: 'Outstanding understanding of photosynthesis. Keep up the excellent work!',
      breakdown: {
        'Cell Biology': { score: 90, total: 100 },
        'Photosynthesis': { score: 95, total: 100 },
        'Respiration': { score: 90, total: 100 }
      }
    },
    {
      id: 3,
      examTitle: 'Physics Test',
      subject: 'Physics',
      teacher: 'David Wilson',
      examDate: '2024-01-10',
      score: 78,
      grade: 'B+',
      totalQuestions: 25,
      correctAnswers: 19,
      timeSpent: '60 minutes',
      comments: 'Good grasp of mechanics. Work on electromagnetic concepts for better understanding.',
      breakdown: {
        'Mechanics': { score: 85, total: 100 },
        'Thermodynamics': { score: 75, total: 100 },
        'Electromagnetism': { score: 70, total: 100 }
      }
    },
    {
      id: 4,
      examTitle: 'Chemistry Lab Test',
      subject: 'Chemistry',
      teacher: 'Mary Brown',
      examDate: '2024-01-08',
      score: 88,
      grade: 'A',
      totalQuestions: 18,
      correctAnswers: 16,
      timeSpent: '40 minutes',
      comments: 'Excellent practical knowledge. Strong understanding of chemical reactions.',
      breakdown: {
        'Organic Chemistry': { score: 90, total: 100 },
        'Inorganic Chemistry': { score: 85, total: 100 },
        'Physical Chemistry': { score: 90, total: 100 }
      }
    },
    {
      id: 5,
      examTitle: 'English Literature',
      subject: 'English',
      teacher: 'Lisa Garcia',
      examDate: '2024-01-05',
      score: 82,
      grade: 'B+',
      totalQuestions: 12,
      correctAnswers: 10,
      timeSpent: '50 minutes',
      comments: 'Good analysis of themes. Improve on character development discussions.',
      breakdown: {
        'Poetry Analysis': { score: 85, total: 100 },
        'Prose': { score: 80, total: 100 },
        'Drama': { score: 80, total: 100 }
      }
    }
  ]

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Load results from localStorage or use dummy data
    const resultsKey = `pastResults_${user.email}`
    const stored = localStorage.getItem(resultsKey)
    if (stored) {
      setResults(JSON.parse(stored))
    } else {
      setResults(dummyResults)
      localStorage.setItem(resultsKey, JSON.stringify(dummyResults))
    }
  }, [])

  const getGradeColor = (grade) => {
    if (['A', 'A+'].includes(grade)) return 'text-green-600 bg-green-100'
    if (['B', 'B+'].includes(grade)) return 'text-blue-600 bg-blue-100'
    if (['C', 'C+'].includes(grade)) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const subjects = [...new Set(results.map(r => r.subject))]
  
  const filteredResults = results.filter(result => {
    if (filterSubject === 'all') return true
    return result.subject === filterSubject
  })

  const averageScore = results.length > 0 
    ? Math.round(results.reduce((acc, result) => acc + result.score, 0) / results.length)
    : 0

  const totalExams = results.length
  const passedExams = results.filter(r => r.score >= 60).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Past Exam Results</h2>
        <p className="text-gray-600 mb-6">
          View your complete exam history, scores, and detailed feedback from teachers.
        </p>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">Average Score</p>
                <p className="text-2xl font-bold text-blue-900">{averageScore}%</p>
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
                <p className="text-sm font-medium text-green-800">Total Exams</p>
                <p className="text-2xl font-bold text-green-900">{totalExams}</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-purple-800">Pass Rate</p>
                <p className="text-2xl font-bold text-purple-900">
                  {totalExams > 0 ? Math.round((passedExams / totalExams) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-full mr-3">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-yellow-800">Subjects</p>
                <p className="text-2xl font-bold text-yellow-900">{subjects.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Subject</label>
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
          >
            <option value="all">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Exam Results ({filteredResults.length})
        </h3>

        {filteredResults.length > 0 ? (
          <div className="space-y-6">
            {filteredResults.map((result) => (
              <div key={result.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{result.examTitle}</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>📚 Subject: {result.subject}</p>
                      <p>👨‍🏫 Teacher: {result.teacher}</p>
                      <p>📅 Date: {new Date(result.examDate).toLocaleDateString()}</p>
                      <p>⏱️ Time Spent: {result.timeSpent}</p>
                      <p>✅ Correct: {result.correctAnswers}/{result.totalQuestions}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className={`text-3xl font-bold ${getScoreColor(result.score)}`}>
                        {result.score}%
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(result.grade)}`}>
                        Grade {result.grade}
                      </div>
                    </div>
                  </div>
                </div>

                {result.comments && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h5 className="font-semibold text-blue-900 mb-2">Teacher Comments:</h5>
                    <p className="text-blue-800">{result.comments}</p>
                  </div>
                )}

                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedResult(result)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                  <button className="bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
                    Download Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Results Found</h3>
            <p className="text-gray-600">
              {filterSubject === 'all' 
                ? 'You haven\'t completed any exams yet.' 
                : `No results found for ${filterSubject}.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Subject Performance Chart */}
      {results.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Subject Performance</h3>
          <div className="space-y-4">
            {subjects.map((subject) => {
              const subjectResults = results.filter(r => r.subject === subject)
              const avgScore = Math.round(subjectResults.reduce((acc, r) => acc + r.score, 0) / subjectResults.length)
              
              return (
                <div key={subject} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">{subject}</span>
                      <span className={`font-bold ${getScoreColor(avgScore)}`}>
                        {avgScore}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all duration-500 ${
                            avgScore >= 90 ? 'bg-green-500' :
                            avgScore >= 80 ? 'bg-blue-500' :
                            avgScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${avgScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500">{subjectResults.length} exam(s)</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Detailed Result Modal */}
      {selectedResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Detailed Results</h3>
                <button
                  onClick={() => setSelectedResult(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{selectedResult.examTitle}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <p>📚 Subject: {selectedResult.subject}</p>
                  <p>👨‍🏫 Teacher: {selectedResult.teacher}</p>
                  <p>📅 Date: {new Date(selectedResult.examDate).toLocaleDateString()}</p>
                  <p>⏱️ Time: {selectedResult.timeSpent}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <h5 className="font-semibold text-blue-900 mb-3">Overall Performance</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Score:</span>
                      <span className={`font-bold ${getScoreColor(selectedResult.score)}`}>
                        {selectedResult.score}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Grade:</span>
                      <span className={`font-bold ${getGradeColor(selectedResult.grade).split(' ')[0]}`}>
                        {selectedResult.grade}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Correct Answers:</span>
                      <span>{selectedResult.correctAnswers}/{selectedResult.totalQuestions}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-6">
                  <h5 className="font-semibold text-green-900 mb-3">Topic Breakdown</h5>
                  <div className="space-y-3">
                    {Object.entries(selectedResult.breakdown).map(([topic, data]) => (
                      <div key={topic}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{topic}</span>
                          <span className={getScoreColor(data.score)}>{data.score}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              data.score >= 90 ? 'bg-green-500' :
                              data.score >= 80 ? 'bg-blue-500' :
                              data.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${data.score}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {selectedResult.comments && (
                <div className="bg-yellow-50 rounded-lg p-6 mb-6">
                  <h5 className="font-semibold text-yellow-900 mb-3">Teacher Comments:</h5>
                  <p className="text-yellow-800">{selectedResult.comments}</p>
                </div>
              )}

              <button
                onClick={() => setSelectedResult(null)}
                className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PastResults