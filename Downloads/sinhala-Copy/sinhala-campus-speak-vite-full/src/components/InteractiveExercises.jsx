import React, { useState, useEffect } from 'react'
import { progressTracker } from '../lib/progress'

// Fill-in-the-blank exercise component
function FillInTheBlank({ phrase, onComplete }) {
  const [userAnswer, setUserAnswer] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [result, setResult] = useState(null)

  // Create blanks in the sentence (remove key words)
  const createBlanks = (text, transliteration) => {
    const words = text.split(' ')
    const transWords = transliteration.split(' ')
    
    // Remove 1-2 key words (not articles/prepositions)
    const keyWords = words.filter(word => word.length > 3)
    const blankWord = keyWords[Math.floor(Math.random() * keyWords.length)]
    const blankIndex = words.indexOf(blankWord)
    
    return {
      sentence: words.map((word, i) => i === blankIndex ? '______' : word).join(' '),
      answer: blankWord,
      hint: transWords[blankIndex] || '',
      fullSentence: text
    }
  }

  const [exercise] = useState(() => createBlanks(phrase.si, phrase.translit_lat))

  const checkAnswer = () => {
    const isCorrect = userAnswer.trim().toLowerCase() === exercise.answer.toLowerCase()
    setResult(isCorrect)
    
    if (onComplete) {
      onComplete(isCorrect ? 100 : 0)
    }
  }

  return (
    <div className="bg-white rounded-lg p-4 border">
      <h4 className="font-medium mb-3">Fill in the blank:</h4>
      
      <div className="mb-4">
        <div className="text-lg font-sinhala mb-2">{exercise.sentence}</div>
        <div className="text-sm text-gray-600 mb-1">{phrase.en}</div>
        <div className="text-sm text-gray-500">{phrase.translit_ta}</div>
      </div>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Type the missing word..."
          className="flex-1 px-3 py-2 border rounded-lg"
          onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
        />
        <button
          onClick={checkAnswer}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Check
        </button>
      </div>

      <div className="flex gap-2 text-sm">
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-blue-600 hover:underline"
        >
          💡 Hint
        </button>
      </div>

      {showHint && (
        <div className="mt-2 p-2 bg-yellow-50 rounded text-sm">
          Pronunciation: {exercise.hint}
        </div>
      )}

      {result !== null && (
        <div className={`mt-3 p-2 rounded ${result ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {result ? (
            <div>✅ Correct! The answer is "{exercise.answer}"</div>
          ) : (
            <div>❌ Not quite. The correct answer is "{exercise.answer}"</div>
          )}
        </div>
      )}
    </div>
  )
}

// Matching game component
function MatchingGame({ phrases, onComplete }) {
  const [matches, setMatches] = useState({})
  const [score, setScore] = useState(0)
  const [gameComplete, setGameComplete] = useState(false)

  // Select 5 random phrases for the game
  const [gameData] = useState(() => {
    const selected = phrases.slice(0, 5)
    const sinhala = selected.map((p, i) => ({ id: i, text: p.si, type: 'sinhala' }))
    const english = selected.map((p, i) => ({ id: i, text: p.en, type: 'english' }))
    
    // Shuffle the English options
    const shuffledEnglish = [...english].sort(() => Math.random() - 0.5)
    
    return { sinhala, english: shuffledEnglish, answers: selected }
  })

  const handleMatch = (sinhalaId, englishId) => {
    const newMatches = { ...matches, [sinhalaId]: englishId }
    setMatches(newMatches)

    // Check if all matches are made
    if (Object.keys(newMatches).length === gameData.sinhala.length) {
      let correctCount = 0
      Object.entries(newMatches).forEach(([sinId, engId]) => {
        if (parseInt(sinId) === parseInt(engId)) correctCount++
      })
      
      const finalScore = Math.round((correctCount / gameData.sinhala.length) * 100)
      setScore(finalScore)
      setGameComplete(true)
      
      if (onComplete) onComplete(finalScore)
    }
  }

  return (
    <div className="bg-white rounded-lg p-4 border">
      <h4 className="font-medium mb-3">Match Sinhala phrases with English meanings:</h4>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h5 className="text-sm font-medium text-gray-700 mb-2">Sinhala</h5>
          <div className="space-y-2">
            {gameData.sinhala.map((item) => (
              <div
                key={item.id}
                className={`p-2 rounded border cursor-pointer ${
                  matches[item.id] !== undefined ? 'bg-blue-50 border-blue-300' : 'hover:bg-gray-50'
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h5 className="text-sm font-medium text-gray-700 mb-2">English</h5>
          <div className="space-y-2">
            {gameData.english.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  // Find which sinhala item to match with
                  const lastSinhala = gameData.sinhala.find(s => matches[s.id] === undefined)
                  if (lastSinhala && !gameComplete) {
                    handleMatch(lastSinhala.id, item.id)
                  }
                }}
                className={`p-2 rounded border cursor-pointer ${
                  Object.values(matches).includes(item.id) ? 'bg-green-50 border-green-300' : 'hover:bg-gray-50'
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {gameComplete && (
        <div className="mt-4 p-3 bg-blue-50 rounded">
          <div className="font-medium">Game Complete!</div>
          <div className="text-sm text-gray-600">Score: {score}%</div>
          <div className="text-xs text-gray-500 mt-1">
            You matched {Math.round(score/20)} out of {gameData.sinhala.length} phrases correctly.
          </div>
        </div>
      )}
    </div>
  )
}

// Conversation practice component
function ConversationPractice({ scenario, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [responses, setResponses] = useState([])
  const [score, setScore] = useState(0)

  const scenarios = {
    canteen: {
      title: "Ordering at the Canteen",
      steps: [
        {
          situation: "You want to order rice and curry",
          npc: "කොහොමද? මොනවද ඕන?",
          npc_en: "How are you? What do you want?",
          options: [
            { si: "බත් කරී එකක් දෙන්න", en: "Give me rice and curry", correct: true },
            { si: "මට කිරි නැහැ", en: "I don't have milk", correct: false },
            { si: "මම යනවා", en: "I'm going", correct: false }
          ]
        },
        {
          situation: "They ask about spice level",
          npc: "මිරිස් කොච්චරද?",
          npc_en: "How much spice?",
          options: [
            { si: "මිරිස් අඩු කරන්න", en: "Less spice please", correct: true },
            { si: "වතුර දෙන්න", en: "Give water", correct: false },
            { si: "ගණන් කීයද?", en: "How much is the price?", correct: false }
          ]
        },
        {
          situation: "Time to pay",
          npc: "හරි, ගණන් 150 රුපියල්",
          npc_en: "Okay, that's 150 rupees",
          options: [
            { si: "හරි, මෙන්න", en: "Okay, here you go", correct: true },
            { si: "මට කැමති නැහැ", en: "I don't like it", correct: false },
            { si: "ඒක වැඩිය", en: "That's too much", correct: false }
          ]
        }
      ]
    }
  }

  const currentScenario = scenarios[scenario] || scenarios.canteen
  const currentStepData = currentScenario.steps[currentStep]

  const selectResponse = (option) => {
    const newResponses = [...responses, option]
    setResponses(newResponses)

    if (option.correct) {
      setScore(score + Math.round(100 / currentScenario.steps.length))
    }

    if (currentStep < currentScenario.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Conversation complete
      if (onComplete) onComplete(score)
    }
  }

  if (!currentStepData) {
    return (
      <div className="bg-white rounded-lg p-4 border">
        <div className="text-center">
          <h4 className="font-medium mb-2">Conversation Complete! 🎉</h4>
          <div className="text-lg font-bold text-green-600">{score}%</div>
          <div className="text-sm text-gray-600">
            You successfully completed the {currentScenario.title} scenario
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg p-4 border">
      <h4 className="font-medium mb-3">{currentScenario.title}</h4>
      
      <div className="mb-4">
        <div className="text-sm text-gray-600 mb-2">Situation: {currentStepData.situation}</div>
        
        <div className="bg-blue-50 rounded-lg p-3 mb-3">
          <div className="font-medium">Staff says:</div>
          <div className="text-lg">{currentStepData.npc}</div>
          <div className="text-sm text-gray-600">{currentStepData.npc_en}</div>
        </div>

        <div className="text-sm font-medium mb-2">How do you respond?</div>
        <div className="space-y-2">
          {currentStepData.options.map((option, index) => (
            <button
              key={index}
              onClick={() => selectResponse(option)}
              className="w-full text-left p-3 border rounded-lg hover:bg-gray-50"
            >
              <div className="font-medium">{option.si}</div>
              <div className="text-sm text-gray-600">{option.en}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Step {currentStep + 1} of {currentScenario.steps.length} • Score: {score}%
      </div>
    </div>
  )
}

// Main interactive exercises component
export default function InteractiveExercises({ phrases, topicCode }) {
  const [currentExercise, setCurrentExercise] = useState('fillblank')
  const [exerciseScore, setExerciseScore] = useState(null)
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)

  const exercises = {
    fillblank: 'Fill in the Blank',
    matching: 'Matching Game',
    conversation: 'Conversation Practice'
  }

  const handleExerciseComplete = (score) => {
    setExerciseScore(score)
    
    // Record progress for the exercise
    if (currentExercise === 'fillblank') {
      const phrase = phrases[currentPhraseIndex]
      progressTracker.recordAttempt(phrase.id, topicCode, score, 2) // exercises are difficulty 2
    }
  }

  const nextExercise = () => {
    setExerciseScore(null)
    if (currentExercise === 'fillblank') {
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length)
    }
  }

  if (!phrases || phrases.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow">
        <div className="text-center text-gray-600">
          No phrases available for exercises. Please select a topic first.
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        🎯 Interactive Exercises
      </h2>

      {/* Exercise type selector */}
      <div className="flex gap-2 mb-6">
        {Object.entries(exercises).map(([key, name]) => (
          <button
            key={key}
            onClick={() => {
              setCurrentExercise(key)
              setExerciseScore(null)
            }}
            className={`px-4 py-2 rounded-lg border ${
              currentExercise === key
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white hover:bg-gray-50 border-gray-300'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Exercise content */}
      <div className="mb-4">
        {currentExercise === 'fillblank' && (
          <FillInTheBlank
            phrase={phrases[currentPhraseIndex]}
            onComplete={handleExerciseComplete}
          />
        )}
        
        {currentExercise === 'matching' && (
          <MatchingGame
            phrases={phrases}
            onComplete={handleExerciseComplete}
          />
        )}
        
        {currentExercise === 'conversation' && (
          <ConversationPractice
            scenario={topicCode}
            onComplete={handleExerciseComplete}
          />
        )}
      </div>

      {/* Results and next button */}
      {exerciseScore !== null && (
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <div className="font-medium">
              Exercise Score: <span className={`${
                exerciseScore >= 80 ? 'text-green-600' :
                exerciseScore >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>{exerciseScore}%</span>
            </div>
            {exerciseScore >= 80 && <div className="text-sm text-green-600">🎉 Excellent work!</div>}
            {exerciseScore >= 60 && exerciseScore < 80 && <div className="text-sm text-yellow-600">👍 Good job!</div>}
            {exerciseScore < 60 && <div className="text-sm text-red-600">💪 Keep practicing!</div>}
          </div>
          
          <button
            onClick={nextExercise}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            {currentExercise === 'fillblank' ? 'Next Phrase' : 'Try Again'}
          </button>
        </div>
      )}
    </div>
  )
} 