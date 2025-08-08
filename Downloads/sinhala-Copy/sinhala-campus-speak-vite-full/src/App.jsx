import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Topic from './pages/Topic.jsx'
import Review from './pages/Review.jsx'

export default function App(){
  return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/topic/:code' element={<Topic/>} />
      <Route path='/review' element={<Review/>} />
    </Routes>
  )
}
