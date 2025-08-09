import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import ProgressDashboard from '../components/ProgressDashboard'
import CulturalGuide from '../components/CulturalGuide'
import { progressTracker } from '../lib/progress'
import { Link } from 'react-router-dom'

export default function Home() {
  const [reviewPhrases, setReviewPhrases] = useState([])
  const [showCulturalGuide, setShowCulturalGuide] = useState(false)

  useEffect(() => {
    // Get phrases due for review
    const phrasesForReview = progressTracker.getPhrasesForReview(null, 5)
    setReviewPhrases(phrasesForReview)
  }, [])

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome message */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            வணக்கம்! Welcome to Sinhala Campus Speak
          </h1>
          <p className="text-gray-600">
            Master spoken Sinhala for university life. Practice with friends, order food, and navigate campus confidently.
          </p>
        </div>

        {/* Progress Dashboard */}
        <ProgressDashboard />

        {/* Spaced Repetition Review Section */}
        {reviewPhrases.length > 0 && (
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              🔄 Review Time!
            </h2>
            <p className="text-gray-700 mb-4">
              You have {reviewPhrases.length} phrases ready for review. Keep practicing to maintain your memory!
            </p>
            
            <div className="space-y-2 mb-4">
              {reviewPhrases.slice(0, 3).map((phrase) => (
                <div key={phrase.phraseId} className="flex items-center justify-between p-2 bg-white rounded border">
                  <div>
                    <span className="font-medium">Phrase #{phrase.phraseId}</span>
                    <span className="text-sm text-gray-600 ml-2">
                      Mastery: {phrase.masteryLevel}/5
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {phrase.attempts} attempts • {Math.round(phrase.averageScore)}% avg
                  </div>
                </div>
              ))}
              {reviewPhrases.length > 3 && (
                <div className="text-sm text-gray-600">
                  ...and {reviewPhrases.length - 3} more phrases
                </div>
              )}
            </div>

            <Link
              to="/review"
              className="inline-block px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Start Review Session
            </Link>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            to="/topic/hostel"
            className="p-4 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors"
          >
            <div className="text-2xl mb-2">🏠</div>
            <h3 className="font-semibold">Hostel & Friends</h3>
            <p className="text-sm text-gray-600">Casual conversations with roommates</p>
          </Link>

          <Link
            to="/topic/canteen"
            className="p-4 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
          >
            <div className="text-2xl mb-2">🍽️</div>
            <h3 className="font-semibold">Canteen & Restaurants</h3>
            <p className="text-sm text-gray-600">Order food and drinks confidently</p>
          </Link>

          <Link
            to="/topic/lecture"
            className="p-4 bg-purple-50 rounded-lg border border-purple-200 hover:bg-purple-100 transition-colors"
          >
            <div className="text-2xl mb-2">📚</div>
            <h3 className="font-semibold">Lecture & Lab</h3>
            <p className="text-sm text-gray-600">Academic conversations and questions</p>
          </Link>
        </div>

        {/* Cultural Guide Toggle */}
        <div className="text-center">
          <button
            onClick={() => setShowCulturalGuide(!showCulturalGuide)}
            className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
          >
            {showCulturalGuide ? 'Hide' : 'Show'} Cultural Guide 🏛️
          </button>
        </div>

        {/* Cultural Guide */}
        {showCulturalGuide && <CulturalGuide />}

        {/* Getting Started Tips */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h2 className="text-xl font-bold mb-4 text-blue-800">🚀 Getting Started</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">For Beginners:</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Start with "Hostel & Friends" for casual phrases</li>
                <li>• Use the "Listen" button to hear pronunciation</li>
                <li>• Practice speaking with the "Speak" button</li>
                <li>• Check pronunciation tips for difficult sounds</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Study Tips:</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Practice daily for better retention</li>
                <li>• Focus on one topic at a time</li>
                <li>• Use different speed settings to improve listening</li>
                <li>• Review phrases regularly for long-term memory</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
