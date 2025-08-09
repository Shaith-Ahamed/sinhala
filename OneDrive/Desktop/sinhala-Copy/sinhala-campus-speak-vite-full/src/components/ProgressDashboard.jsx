import React, { useState, useEffect } from 'react'
import { progressTracker } from '../lib/progress'

export default function ProgressDashboard() {
  const [stats, setStats] = useState(null)
  const [topicStats, setTopicStats] = useState({})

  useEffect(() => {
    const overallStats = progressTracker.getOverallStats()
    setStats(overallStats)

    // Get stats for each topic
    const topics = ['hostel', 'lecture', 'canteen', 'admin']
    const topicData = {}
    topics.forEach(topic => {
      topicData[topic] = progressTracker.getTopicStats(topic)
    })
    setTopicStats(topicData)
  }, [])

  if (!stats) return null

  const getStreakEmoji = (streak) => {
    if (streak >= 30) return '🔥🔥🔥'
    if (streak >= 14) return '🔥🔥'
    if (streak >= 7) return '🔥'
    if (streak >= 3) return '⭐'
    return '👋'
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow mb-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        📊 Your Learning Progress
      </h2>

      {/* Overall stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.totalPhrases}</div>
          <div className="text-sm text-gray-600">Phrases Practiced</div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.masteredPhrases}</div>
          <div className="text-sm text-gray-600">Mastered</div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-3 text-center">
          <div className={`text-2xl font-bold ${getScoreColor(stats.averageScore)}`}>
            {stats.averageScore}%
          </div>
          <div className="text-sm text-gray-600">Average Score</div>
        </div>
        
        <div className="bg-orange-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-orange-600 flex items-center justify-center gap-1">
            {stats.dailyStreak} {getStreakEmoji(stats.dailyStreak)}
          </div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </div>
      </div>

      {/* Achievement badges */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">🏆 Achievements</h3>
        <div className="flex flex-wrap gap-2">
          {stats.dailyStreak >= 7 && (
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
              🔥 Week Warrior
            </span>
          )}
          {stats.masteredPhrases >= 10 && (
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              🌟 Phrase Master
            </span>
          )}
          {stats.averageScore >= 80 && (
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              🎯 Pronunciation Pro
            </span>
          )}
          {stats.studyDays >= 5 && (
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
              📚 Dedicated Learner
            </span>
          )}
          {stats.totalPhrases >= 50 && (
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
              🚀 Vocabulary Builder
            </span>
          )}
        </div>
      </div>

      {/* Topic breakdown */}
      <div>
        <h3 className="font-semibold mb-3">📈 Progress by Topic</h3>
        <div className="space-y-3">
          {Object.entries(topicStats).map(([topic, data]) => {
            const topicNames = {
              hostel: 'Hostel & Friends',
              lecture: 'Lecture & Lab',
              canteen: 'Canteen & Restaurants',
              admin: 'Admin, Library & Bus'
            }
            
            const completionRate = data.totalAttempts > 0 ? Math.round((data.averageScore / 100) * 100) : 0
            
            return (
              <div key={topic} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{topicNames[topic]}</div>
                  <div className="text-sm text-gray-600">
                    {data.totalAttempts} attempts • Avg: {Math.round(data.averageScore)}%
                    {data.lastStudied && (
                      <span className="ml-2">
                        Last studied: {new Date(data.lastStudied).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        completionRate >= 80 ? 'bg-green-500' :
                        completionRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(completionRate, 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium w-10 text-right">
                    {completionRate}%
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Motivational messages */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
        <div className="text-sm">
          {stats.dailyStreak === 0 && "🌱 Start your learning journey today!"}
          {stats.dailyStreak >= 1 && stats.dailyStreak < 3 && "💪 Keep going! Consistency is key."}
          {stats.dailyStreak >= 3 && stats.dailyStreak < 7 && "🔥 You're building a great habit!"}
          {stats.dailyStreak >= 7 && stats.dailyStreak < 14 && "⭐ Amazing dedication! You're on fire!"}
          {stats.dailyStreak >= 14 && "🏆 Incredible streak! You're becoming fluent!"}
        </div>
        
        {stats.totalPhrases > 0 && (
          <div className="text-xs text-gray-600 mt-1">
            You've practiced {stats.totalPhrases} phrases across {stats.studyDays} days. 
            {stats.masteredPhrases > 0 && ` ${stats.masteredPhrases} phrases are now mastered!`}
          </div>
        )}
      </div>
    </div>
  )
} 