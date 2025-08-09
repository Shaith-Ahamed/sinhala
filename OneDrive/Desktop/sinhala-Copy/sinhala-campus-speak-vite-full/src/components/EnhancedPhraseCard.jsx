import React, { useRef, useState, useEffect } from 'react'
import { speakSmart, createRecognizer } from '../lib/speech'
import { audioManager, SPEED_OPTIONS, getPronunciationTip } from '../lib/audio'
import { progressTracker } from '../lib/progress'
import { similarity } from '../lib/similarity'

export default function EnhancedPhraseCard({ p, topicCode }) {
  const [score, setScore] = useState(null)
  const [heard, setHeard] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0)
  const [showTip, setShowTip] = useState(false)
  const [progress, setProgress] = useState(null)
  const recRef = useRef(null)

  useEffect(() => {
    // Load progress for this phrase
    const phraseProgress = progressTracker.progress.phrases[p.id];
    setProgress(phraseProgress);
  }, [p.id]);

  const playAudio = async (speed = playbackSpeed) => {
    // Try native audio first, fallback to TTS
    if (p.audio) {
      const success = await audioManager.playNativeAudio(p.audio, speed);
      if (success !== null) return; // Native audio played successfully
    }
    
    // Fallback to TTS
    await speakSmart(p);
  }

  const startRecording = () => {
    const rec = createRecognizer('si-LK', (transcript) => {
      setHeard(transcript)
      const pronunciationScore = Math.round(similarity(transcript, p.translit_lat) * 100)
      setScore(pronunciationScore)
      
      // Record the attempt in progress tracker
      progressTracker.recordAttempt(p.id, topicCode, pronunciationScore, getDifficultyLevel(p))
      setProgress(progressTracker.progress.phrases[p.id])
      
      setIsRecording(false)
      try { rec.stop?.() } catch {}
    })
    
    if (!rec) return alert('Speech recognition not supported in this browser')
    
    recRef.current = rec
    setIsRecording(true)
    rec.start()
    
    // Auto-stop after 10 seconds
    setTimeout(() => {
      if (isRecording) {
        setIsRecording(false)
        try { rec.stop?.() } catch {}
      }
    }, 10000)
  }

  const stopRecording = () => {
    if (recRef.current) {
      setIsRecording(false)
      try { recRef.current.stop?.() } catch {}
    }
  }

  const getDifficultyLevel = (phrase) => {
    // Simple difficulty assessment based on phrase characteristics
    let difficulty = 1;
    if (phrase.si.length > 20) difficulty++;
    if (phrase.register === 'formal') difficulty++;
    if (getPronunciationTip(phrase.si)) difficulty++;
    return Math.min(difficulty, 3);
  }

  const getMasteryColor = (level) => {
    if (!level) return 'bg-gray-100';
    const colors = [
      'bg-red-100 text-red-800',    // 0 - beginner
      'bg-orange-100 text-orange-800', // 1 - learning
      'bg-yellow-100 text-yellow-800', // 2 - practicing
      'bg-blue-100 text-blue-800',     // 3 - improving
      'bg-green-100 text-green-800',   // 4 - good
      'bg-emerald-100 text-emerald-800' // 5 - mastered
    ];
    return colors[level] || colors[0];
  }

  const getMasteryLabel = (level) => {
    const labels = ['New', 'Learning', 'Practicing', 'Improving', 'Good', 'Mastered'];
    return labels[level] || 'New';
  }

  const pronunciationTip = getPronunciationTip(p.si);

  return (
    <div className="bg-white rounded-xl p-4 shadow mb-3 border-l-4 border-indigo-400">
      {/* Progress indicator */}
      {progress && (
        <div className="flex items-center gap-2 mb-2 text-xs">
          <span className={`px-2 py-0.5 rounded-full ${getMasteryColor(progress.masteryLevel)}`}>
            {getMasteryLabel(progress.masteryLevel)}
          </span>
          <span className="text-gray-500">
            Attempts: {progress.attempts} | Best: {progress.bestScore}% | Avg: {Math.round(progress.averageScore)}%
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="text-2xl font-bold mb-1">{p.si}</div>
          <div className="italic text-gray-600 mb-1">{p.translit_lat}</div>
          {p.translit_ta && <div className="text-gray-500 mb-1">{p.translit_ta}</div>}
          <div className="mb-2">{p.en}</div>
          
          <div className="flex flex-wrap gap-1 mb-2">
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              p.register === 'informal' ? 'bg-blue-50 text-blue-700' :
              p.register === 'polite' ? 'bg-green-50 text-green-700' :
              p.register === 'formal' ? 'bg-purple-50 text-purple-700' :
              'bg-gray-50 text-gray-700'
            }`}>
              {p.register}
            </span>
            
            {pronunciationTip && (
              <button
                onClick={() => setShowTip(!showTip)}
                className="px-2 py-0.5 rounded-full text-xs bg-yellow-50 text-yellow-700 hover:bg-yellow-100"
              >
                💡 Pronunciation Tip
              </button>
            )}
          </div>

          {/* Pronunciation tip */}
          {showTip && pronunciationTip && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-2 text-sm">
              <div className="font-medium">Sound: {pronunciationTip.sound}</div>
              <div className="text-gray-700 mb-1">{pronunciationTip.tip}</div>
              <div className="text-gray-600">Tamil equivalent: {pronunciationTip.tamil_equivalent}</div>
            </div>
          )}
        </div>

        {/* Audio controls */}
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => playAudio()}
              className="px-3 py-2 rounded-lg border bg-blue-50 hover:bg-blue-100 text-sm"
            >
              ▶ Listen
            </button>
            
            {isRecording ? (
              <button
                onClick={stopRecording}
                className="px-3 py-2 rounded-lg border bg-red-50 hover:bg-red-100 text-sm animate-pulse"
              >
                ⏹ Stop
              </button>
            ) : (
              <button
                onClick={startRecording}
                className="px-3 py-2 rounded-lg border bg-cyan-50 hover:bg-cyan-100 text-sm"
              >
                🎙 Speak
              </button>
            )}
          </div>

          {/* Speed controls */}
          <div className="flex gap-1">
            {Object.entries(SPEED_OPTIONS).map(([key, option]) => (
              <button
                key={key}
                onClick={() => {
                  setPlaybackSpeed(option.value);
                  audioManager.setPlaybackRate(option.value);
                }}
                className={`px-2 py-1 text-xs rounded border ${
                  playbackSpeed === option.value 
                    ? 'bg-indigo-100 text-indigo-800 border-indigo-300' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Score display */}
      {score !== null && (
        <div className="mt-3 p-2 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              Pronunciation score: <span className={`font-bold ${
                score >= 80 ? 'text-green-600' : 
                score >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>{score}%</span>
              {heard && <span className="text-gray-500 ml-2">({heard})</span>}
            </div>
            
            {score >= 80 && (
              <span className="text-green-600 text-sm">🎉 Great job!</span>
            )}
          </div>
          
          {score < 60 && (
            <div className="text-xs text-gray-600 mt-1">
              💡 Try speaking more clearly or check the pronunciation tip above
            </div>
          )}
        </div>
      )}

      {/* Next review indicator */}
      {progress && progress.nextReview > Date.now() && (
        <div className="mt-2 text-xs text-gray-500">
          Next review: {new Date(progress.nextReview).toLocaleDateString()}
        </div>
      )}
    </div>
  )
} 