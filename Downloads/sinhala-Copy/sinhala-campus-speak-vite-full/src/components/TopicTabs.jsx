import React from 'react'
import { Link } from 'react-router-dom'
import topics from '../data/index.json'

export default function TopicTabs({ active }){
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {topics.map(t => (
        <Link key={t.code} to={`/topic/${t.code}`} className={`px-3 py-2 rounded-full border ${active===t.code?'bg-black text-white':'bg-white'}`}>
          {t.name}
        </Link>
      ))}
    </div>
  )
}
