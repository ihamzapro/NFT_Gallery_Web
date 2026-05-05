import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Eye, TrendingUp } from 'lucide-react'
import './NFTCard.css'

function NFTCard({ nft }) {
  const [isLiked, setIsLiked] = React.useState(false)

  const handleLike = (e) => {
    e.preventDefault()
    setIsLiked(!isLiked)
  }

  const rarityColors = {
    common: '#808080',
    uncommon: '#00d97f',
    rare: '#00d9ff',
    epic: '#ff6b9d'
  }

  return (
    <Link to={`/nft/${nft.id}`} className="nft-card-wrapper">
      <div className="nft-card fade-in">
        {/* Image Container */}
        <div className="nft-image-container">
          <img src={nft.image} alt={nft.name} className="nft-image" />
          <div className="nft-overlay">
            <button 
              className={`like-btn ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
            >
              <Heart size={20} />
            </button>
          </div>
          <div className="rarity-badge" style={{ borderColor: rarityColors[nft.rarity] }}>
            <TrendingUp size={14} />
            <span>{nft.rarity}</span>
          </div>
        </div>

        {/* Content */}
        <div className="nft-content">
          <h3 className="nft-name">{nft.name}</h3>
          <p className="nft-artist">by {nft.artist}</p>

          {/* Stats */}
          <div className="nft-stats">
            <div className="stat">
              <Eye size={16} />
              <span>{nft.views}</span>
            </div>
            <div className={`stat ${isLiked ? 'liked' : ''}`}>
              <Heart size={16} />
              <span>{nft.likes}</span>
            </div>
          </div>

          {/* Price */}
          <div className="nft-price">
            <span className="price-label">Price</span>
            <span className="price-value">{nft.price} {nft.currency}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default NFTCard
