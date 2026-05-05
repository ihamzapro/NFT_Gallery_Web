import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <Sparkles className="logo-icon" />
          <span>NFT Gallery</span>
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Gallery</Link>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <button className="connect-btn">
          Connect Wallet
        </button>
      </div>
    </header>
  )
}

export default Header
