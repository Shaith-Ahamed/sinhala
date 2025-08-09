import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import topics from '../data/index.json'
import hostel from '../data/phrases/hostel.json'
import lecture from '../data/phrases/lecture.json'
import canteen from '../data/phrases/canteen.json'
import admin from '../data/phrases/admin.json'
import Layout from '../components/Layout'
import EnhancedPhraseCard from '../components/EnhancedPhraseCard'
import InteractiveExercises from '../components/InteractiveExercises'

const MAP = { hostel, lecture, canteen, admin }

export default function Topic() {
  const { code } = useParams()
  const phrases = MAP[code] || []
  const topic = topics.find(t => t.code === code)
  const [currentView, setCurrentView] = useState('phrases')

  const views = {
    phrases: 'Practice Phrases',
    exercises: 'Interactive Exercises'
  }

  return (
    <Layout active={code}>
      <div className="space-y-6">
        {/* Topic Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">{topic?.name || code}</h2>
          <p className="text-gray-600">
            {code === 'hostel' && 'Learn casual phrases for talking with friends and roommates'}
            {code === 'lecture' && 'Academic vocabulary for classroom and lab interactions'}
            {code === 'canteen' && 'Essential phrases for ordering food and dining'}
            {code === 'admin' && 'Navigate university services, library, and transportation'}
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center gap-2">
          {Object.entries(views).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setCurrentView(key)}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                currentView === key
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white hover:bg-gray-50 border-gray-300'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Content based on current view */}
        {currentView === 'phrases' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Practice Phrases ({phrases.length})</h3>
              <div className="text-sm text-gray-600">
                Click "Listen" to hear pronunciation, then "Speak" to practice
              </div>
            </div>
            
            {phrases.map(p => (
              <EnhancedPhraseCard key={p.id} p={p} topicCode={code} />
            ))}
          </div>
        )}

        {currentView === 'exercises' && (
          <InteractiveExercises phrases={phrases} topicCode={code} />
        )}

        {/* Topic-specific tips */}
        <div className="bg-gray-50 rounded-xl p-6">
          <h3 className="font-semibold mb-3">💡 Tips for {topic?.name}</h3>
          
          {code === 'hostel' && (
            <div className="space-y-2 text-sm text-gray-700">
              <p>• Use informal language with friends your age</p>
              <p>• "මචං" (machan) is a friendly way to address male friends</p>
              <p>• Practice casual contractions like "කාලද?" instead of formal "කාලා ද?"</p>
              <p>• Learn to negotiate and share space politely</p>
            </div>
          )}
          
          {code === 'canteen' && (
            <div className="space-y-2 text-sm text-gray-700">
              <p>• Use polite language with service staff</p>
              <p>• Learn numbers for quantities and prices</p>
              <p>• Know how to customize your order (spice level, ingredients)</p>
              <p>• Practice pointing and describing food items</p>
            </div>
          )}
          
          {code === 'lecture' && (
            <div className="space-y-2 text-sm text-gray-700">
              <p>• Use formal/neutral language in academic settings</p>
              <p>• Learn to ask for clarification politely</p>
              <p>• Practice academic vocabulary and technical terms</p>
              <p>• Know how to discuss assignments and deadlines</p>
            </div>
          )}
          
          {code === 'admin' && (
            <div className="space-y-2 text-sm text-gray-700">
              <p>• Use formal language with administrative staff</p>
              <p>• Learn to ask for documents and certificates</p>
              <p>• Practice explaining your needs clearly</p>
              <p>• Know transportation and location vocabulary</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
