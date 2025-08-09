import React from 'react'
import { canSTT } from '../lib/speech'
import TopicTabs from './TopicTabs'

export default function Layout({ children, active }){
  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-black text-white grid place-items-center font-extrabold">SI</div>
          <h1 className="text-xl font-bold">Sinhala Campus Speak</h1>
        </div>
        <div className="text-xs inline-flex gap-2">
          <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">si → ta → en</span>
          <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{canSTT() ? 'Speech: OK' : 'Speech: N/A'}</span>
        </div>
      </header>
      <p className="text-gray-600 mb-4">Learn Sinhala for hostel, lectures, and canteen. Tap <b>Listen</b>, then try <b>Speak</b> to get an instant pronunciation score.</p>
      <TopicTabs active={active} />
      {children}
      <footer className="text-center text-gray-500 mt-6 text-xs">Open source • MIT • Content via JSON packs</footer>
    </div>
  )
}
