import React, { useRef, useState } from 'react'
import { speakSmart, createRecognizer } from '../lib/speech'
import { similarity } from '../lib/similarity'

export default function PhraseCard({ p }){
  const [score, setScore] = useState(null)
  const [heard, setHeard] = useState('')
  const recRef = useRef(null)

  const start = () => {
    const rec = createRecognizer('si-LK', (transcript) => {
      setHeard(transcript)
      setScore(Math.round(similarity(transcript, p.translit_lat) * 100))
      try { rec.stop?.() } catch {}
    })
    if(!rec) return alert('Speech recognition not supported in this browser')
    recRef.current = rec
    rec.start()
  }

  

  return (
    <div className="bg-white rounded-xl p-4 shadow mb-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="text-2xl font-bold">{p.si}</div>
          <div className="italic text-gray-600">{p.translit_lat}</div>
          {p.translit_ta && <div className="text-gray-500">{p.translit_ta}</div>}
          <div className="mt-1">{p.en}</div>
          <div className="mt-1 text-xs"><span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">{p.register}</span></div>
        </div>
        <div className="flex gap-2">
          {/* <button onClick={() => speak(`${p.si}`, 'si-LK')} className="px-3 py-2 rounded-lg border">▶ Listen</button> */}
          <button onClick={() => speakSmart(p)} className="px-3 py-2 rounded-lg border">▶ Listen</button>

          <button onClick={start} className="px-3 py-2 rounded-lg border bg-cyan-50">🎙 Speak</button>
        </div>
      </div>
      {score !== null && (
        <div className="mt-2 text-sm">Pronunciation score: <b>{score}%</b> {heard && <span className="text-gray-500">({heard})</span>}</div>
      )}
    </div>
  )
}
