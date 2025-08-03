import { useState, useEffect } from 'react'

function CreateQuestions() {
  const [questionData, setQuestionData] = useState({
    subject: '',
    prompt: '',
    questionType: 'objective'
  })
  const [generatedQuestions, setGeneratedQuestions] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const user = {
  _id: 'u1234567890',
  name: 'Abdullah Ajala',
  email: 'abdullahajala@example.com',
  subject:'chemistry',
  role: 'teacher', // or 'student'
  profilePic: 'https://i.pravatar.cc/150?img=3', // Optional
  createdAt: new Date().toISOString(),
};
    setCurrentUser(user)
    setQuestionData(prev => ({ ...prev, subject: user.subject }))

    // Load saved questions from localStorage
    const storageKey = `generatedQuestions_${user.email}`
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      setGeneratedQuestions(JSON.parse(stored))
    }
  }, [])

  const handleChange = (e) => {
    setQuestionData({
      ...questionData,
      [e.target.name]: e.target.value
    })
  }

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const generateObjectiveQuestion = (prompt, subject) => {
    const templates = {
      Mathematics: [
        {
          question: `What is the solution to the equation: ${prompt}?`,
          options: ['x = 2, y = 3', 'x = -2, y = -3', 'x = 1, y = 4', 'x = 0, y = 1'],
          correctAnswerIndex: 0
        },
        {
          question: `Calculate the derivative of: ${prompt}`,
          options: ['2x + 3', '3x + 2', 'x² + 3x', '2x² + 1'],
          correctAnswerIndex: 0
        }
      ],
      Physics: [
        {
          question: `According to ${prompt}, what is the relationship between force and acceleration?`,
          options: ['F = ma', 'F = mv', 'F = ma²', 'F = m/a'],
          correctAnswerIndex: 0
        },
        {
          question: `In the context of ${prompt}, what is the unit of energy?`,
          options: ['Joule', 'Newton', 'Watt', 'Pascal'],
          correctAnswerIndex: 0
        }
      ],
      Chemistry: [
        {
          question: `What is the molecular formula for ${prompt}?`,
          options: ['H₂O', 'CO₂', 'NaCl', 'CH₄'],
          correctAnswerIndex: 0
        },
        {
          question: `In the reaction involving ${prompt}, what type of bond is formed?`,
          options: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'],
          correctAnswerIndex: 0
        }
      ],
      Biology: [
        {
          question: `What is the primary function of ${prompt} in living organisms?`,
          options: ['Energy production', 'Protein synthesis', 'DNA replication', 'Cell division'],
          correctAnswerIndex: 0
        },
        {
          question: `Which organelle is responsible for ${prompt}?`,
          options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Chloroplast'],
          correctAnswerIndex: 0
        }
      ],
      English: [
        {
          question: `What literary device is primarily used in "${prompt}"?`,
          options: ['Metaphor', 'Simile', 'Alliteration', 'Personification'],
          correctAnswerIndex: 0
        },
        {
          question: `The theme of "${prompt}" can best be described as:`,
          options: ['Love and sacrifice', 'Power and corruption', 'Coming of age', 'Social justice'],
          correctAnswerIndex: 0
        }
      ]
    }

    const subjectTemplates = templates[subject] || templates.Mathematics
    const template = subjectTemplates[Math.floor(Math.random() * subjectTemplates.length)]
    
    return {
      ...template,
      id: Date.now() + Math.random(),
      subject,
      prompt,
      type: 'objective',
      createdAt: new Date().toISOString()
    }
  }

  const generateTheoryQuestion = (prompt, subject) => {
    const templates = {
      Mathematics: [
        {
          question: `Explain the mathematical concept of ${prompt} and provide a detailed solution with steps.`,
          correctAnswer: `The concept of ${prompt} involves systematic problem-solving using mathematical principles. The solution requires understanding the underlying theory and applying appropriate formulas step by step.`
        },
        {
          question: `Derive and explain the formula related to ${prompt}. Show all working steps.`,
          correctAnswer: `The derivation of ${prompt} follows from fundamental mathematical principles. Each step builds upon previous knowledge to reach the final formula.`
        }
      ],
      Physics: [
        {
          question: `Explain the physics principle behind ${prompt} and discuss its real-world applications.`,
          correctAnswer: `The principle of ${prompt} is fundamental in physics and explains how forces, energy, and motion interact in the natural world. Its applications include...`
        },
        {
          question: `Describe the experimental setup to demonstrate ${prompt} and explain the expected results.`,
          correctAnswer: `To demonstrate ${prompt}, we need a controlled experimental setup that allows us to observe and measure the relevant physical quantities...`
        }
      ],
      Chemistry: [
        {
          question: `Explain the chemical process of ${prompt} and write the balanced equation.`,
          correctAnswer: `The chemical process of ${prompt} involves the rearrangement of atoms and molecules. The balanced equation shows the conservation of mass...`
        },
        {
          question: `Discuss the role of ${prompt} in chemical bonding and molecular structure.`,
          correctAnswer: `${prompt} plays a crucial role in determining how atoms bond together to form molecules. This affects the properties and behavior of compounds...`
        }
      ],
      Biology: [
        {
          question: `Explain the biological process of ${prompt} and its importance in living organisms.`,
          correctAnswer: `The biological process of ${prompt} is essential for life as it enables organisms to maintain homeostasis, grow, and reproduce...`
        },
        {
          question: `Describe the structure and function relationship in ${prompt}.`,
          correctAnswer: `The structure of ${prompt} is specifically adapted to perform its function efficiently. Each component has evolved to optimize the biological process...`
        }
      ],
      English: [
        {
          question: `Analyze the literary significance of "${prompt}" and discuss its themes.`,
          correctAnswer: `The literary work "${prompt}" explores several important themes including human nature, society, and moral values. The author uses various literary devices...`
        },
        {
          question: `Explain the historical context of "${prompt}" and its impact on literature.`,
          correctAnswer: `"${prompt}" was written during a significant period in history and reflects the social, political, and cultural issues of its time...`
        }
      ]
    }

    const subjectTemplates = templates[subject] || templates.Mathematics
    const template = subjectTemplates[Math.floor(Math.random() * subjectTemplates.length)]
    
    return {
      ...template,
      id: Date.now() + Math.random(),
      subject,
      prompt,
      type: 'theory',
      createdAt: new Date().toISOString()
    }
  }

  const handleGenerateQuestion = () => {
    if (!questionData.prompt.trim()) {
      showToastMessage('Please enter a prompt or description')
      return
    }

    setIsGenerating(true)

    setTimeout(() => {
      let newQuestion
      
      if (questionData.questionType === 'objective') {
        newQuestion = generateObjectiveQuestion(questionData.prompt, questionData.subject)
      } else {
        newQuestion = generateTheoryQuestion(questionData.prompt, questionData.subject)
      }

      const updatedQuestions = [newQuestion, ...generatedQuestions]
      setGeneratedQuestions(updatedQuestions)

      // Save to localStorage
      const storageKey = `generatedQuestions_${currentUser.email}`
      localStorage.setItem(storageKey, JSON.stringify(updatedQuestions))

      setIsGenerating(false)
      setQuestionData(prev => ({ ...prev, prompt: '' }))
      showToastMessage('Question generated successfully!')
    }, 2000)
  }

  const handleDeleteQuestion = (questionId) => {
    const updatedQuestions = generatedQuestions.filter(q => q.id !== questionId)
    setGeneratedQuestions(updatedQuestions)
    
    const storageKey = `generatedQuestions_${currentUser.email}`
    localStorage.setItem(storageKey, JSON.stringify(updatedQuestions))
    
    showToastMessage('Question deleted successfully')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Create Exam Questions (AI Simulation)</h2>
        <p className="text-gray-600 mb-6">
          Use our AI-powered question generator to create exam questions for your {currentUser?.subject} class.
        </p>

        {/* Question Generation Form */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <input
              type="text"
              name="subject"
              value={questionData.subject}
              onChange={handleChange}
              disabled
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Question Type</label>
            <div className="grid grid-cols-2 gap-4">
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="questionType"
                  value="objective"
                  checked={questionData.questionType === 'objective'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`p-4 rounded-lg border-2 text-center transition-all ${
                  questionData.questionType === 'objective'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="text-2xl mb-2">📝</div>
                  <div className="font-medium">Objective</div>
                  <div className="text-sm text-gray-600">Multiple choice questions</div>
                </div>
              </label>

              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="questionType"
                  value="theory"
                  checked={questionData.questionType === 'theory'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`p-4 rounded-lg border-2 text-center transition-all ${
                  questionData.questionType === 'theory'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="text-2xl mb-2">📖</div>
                  <div className="font-medium">Theory</div>
                  <div className="text-sm text-gray-600">Essay questions</div>
                </div>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prompt/Description
            </label>
            <textarea
              name="prompt"
              value={questionData.prompt}
              onChange={handleChange}
              rows="4"
              placeholder="Enter a topic, concept, or specific area you want to create a question about..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            ></textarea>
          </div>

          <button
            onClick={handleGenerateQuestion}
            disabled={isGenerating}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Generating Question...
              </div>
            ) : (
              '🤖 Generate Question with AI'
            )}
          </button>
        </div>
      </div>

      {/* Generated Questions */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Generated Questions ({generatedQuestions.length})
        </h3>

        {generatedQuestions.length > 0 ? (
          <div className="space-y-6">
            {generatedQuestions.map((question) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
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
                  </div>
                  <button
                    onClick={() => handleDeleteQuestion(question.id)}
                    className="text-red-600 hover:text-red-800 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Question:</h4>
                  <p className="text-gray-700">{question.question}</p>
                </div>

                {question.type === 'objective' ? (
                  <>
                    <div className="bg-blue-50 rounded-lg p-4 mb-4">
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
                  </>
                ) : (
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Expected Answer:</h4>
                    <p className="text-gray-700">{question.correctAnswer}</p>
                  </div>
                )}

                <div className="text-xs text-gray-500 mt-4">
                  Generated on {new Date(question.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Questions Generated Yet</h3>
            <p className="text-gray-600">Use the form above to generate your first AI-powered question.</p>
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

export default CreateQuestions