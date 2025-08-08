import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import EnhancedPhraseCard from '../components/EnhancedPhraseCard'
import { progressTracker } from '../lib/progress'
import hostel from '../data/phrases/hostel.json'
import lecture from '../data/phrases/lecture.json'
import canteen from '../data/phrases/canteen.json'
import admin from '../data/phrases/admin.json'

const ALL_PHRASES = [...hostel, ...lecture, ...canteen, ...admin]

export default function Review() {
  const [reviewPhrases, setReviewPhrases] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sessionStats, setSessionStats] = useState({ completed: 0, total: 0, averageScore: 0 })
  const [sessionComplete, setSessionComplete] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Get phrases due for review
    const phrasesForReview = progressTracker.getPhrasesForReview(null, 15)
    
    // Get full phrase data
    const fullPhrases = phrasesForReview.map(reviewData => {
      const fullPhrase = ALL_PHRASES.find(p => p.id === reviewData.phraseId)
      return fullPhrase ? { ...fullPhrase, reviewData } : null
    }).filter(Boolean)

    setReviewPhrases(fullPhrases)
    setSessionStats({ completed: 0, total: fullPhrases.length, averageScore: 0 })
  }, [])

  const handlePhraseComplete = (score) => {
    const newCompleted = sessionStats.completed + 1
    const newAverage = ((sessionStats.averageScore * sessionStats.completed) + score) / newCompleted

    setSessionStats({
      completed: newCompleted,
      total: sessionStats.total,
      averageScore: Math.round(newAverage)
    })

    // Move to next phrase after a delay
    setTimeout(() => {
      if (currentIndex < reviewPhrases.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        setSessionComplete(true)
      }
    }, 2000)
  }

  if (reviewPhrases.length === 0) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold mb-4">No Reviews Due!</h2>
          <p className="text-gray-600 mb-6">
            Great job! You're all caught up with your reviews. 
            Come back later or practice more phrases to build your vocabulary.
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Back to Home
          </button>
        </div>
      </Layout>
    )
  }

  if (sessionComplete) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-2xl font-bold mb-4">Review Session Complete!</h2>
          
          <div className="bg-white rounded-xl p-6 shadow max-w-md mx-auto mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{sessionStats.completed}</div>
                <div className="text-sm text-gray-600">Phrases Reviewed</div>
              </div>
              <div>
                <div className={`text-2xl font-bold ${
                  sessionStats.averageScore >= 80 ? 'text-green-600' :
                  sessionStats.averageScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {sessionStats.averageScore}%
                </div>
                <div className="text-sm text-gray-600">Average Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {Math.round(sessionStats.completed * 2.5)}
                </div>
                <div className="text-sm text-gray-600">XP Earned</div>
              </div>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            {sessionStats.averageScore >= 90 && (
              <p className="text-green-600 font-medium">🌟 Excellent! Your pronunciation is getting really good!</p>
            )}
            {sessionStats.averageScore >= 70 && sessionStats.averageScore < 90 && (
              <p className="text-blue-600 font-medium">👍 Good work! Keep practicing to improve further.</p>
            )}
            {sessionStats.averageScore < 70 && (
              <p className="text-orange-600 font-medium">💪 Keep practicing! Regular review will help you improve.</p>
            )}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Back to Home
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Review More
            </button>
          </div>
        </div>
      </Layout>
    )
  }

  const currentPhrase = reviewPhrases[currentIndex]
  const progress = ((currentIndex + 1) / reviewPhrases.length) * 100

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">📚 Review Session</h2>
          <p className="text-gray-600">
            Practice phrases that need review to strengthen your memory
          </p>
        </div>

        {/* Progress bar */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-gray-600">
              {currentIndex + 1} of {reviewPhrases.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Session stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-3 shadow text-center">
            <div className="text-lg font-bold text-blue-600">{sessionStats.completed}</div>
            <div className="text-xs text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow text-center">
            <div className="text-lg font-bold text-gray-800">{sessionStats.total - sessionStats.completed}</div>
            <div className="text-xs text-gray-600">Remaining</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow text-center">
            <div className={`text-lg font-bold ${
              sessionStats.averageScore >= 80 ? 'text-green-600' :
              sessionStats.averageScore >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {sessionStats.averageScore || 0}%
            </div>
            <div className="text-xs text-gray-600">Avg Score</div>
          </div>
        </div>

        {/* Review info */}
        {currentPhrase.reviewData && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-600">⏰</span>
              <span className="font-medium">Review Info</span>
            </div>
            <div className="text-sm text-gray-700 grid grid-cols-2 gap-4">
              <div>Last attempt: {Math.round(currentPhrase.reviewData.averageScore)}% average</div>
              <div>Mastery level: {currentPhrase.reviewData.masteryLevel}/5</div>
            </div>
          </div>
        )}

        {/* Current phrase */}
        <div className="space-y-4">
          <EnhancedPhraseCard 
            p={currentPhrase} 
            topicCode={getTopicFromPhrase(currentPhrase)}
            onScoreUpdate={handlePhraseComplete}
          />
        </div>

        {/* Skip button */}
        <div className="text-center">
          <button
            onClick={() => {
              if (currentIndex < reviewPhrases.length - 1) {
                setCurrentIndex(currentIndex + 1)
              } else {
                setSessionComplete(true)
              }
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 text-sm"
          >
            Skip this phrase →
          </button>
        </div>
      </div>
    </Layout>
  )
}

// Helper function to determine topic from phrase ID
function getTopicFromPhrase(phrase) {
  if (phrase.id <= 20) return 'hostel'
  if (phrase.id <= 40) return 'lecture'
  if (phrase.id <= 60) return 'canteen'
  return 'admin'
} 