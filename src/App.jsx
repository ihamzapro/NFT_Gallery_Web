import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Gallery from './pages/Gallery'
import NFTDetails from './pages/NFTDetails'
import Header from './components/Header'
import './App.css'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/nft/:id" element={<NFTDetails />} />
      </Routes>
    </Router>
  )
}

export default App
