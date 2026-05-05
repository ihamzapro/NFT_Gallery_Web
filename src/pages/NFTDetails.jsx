import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Heart, Share2, Eye, TrendingUp, Zap } from 'lucide-react'
import { nftData } from '../data/nftData'
import './NFTDetails.css'

function NFTDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const nft = nftData.find(n => n.id === parseInt(id))
  const [isLiked, setIsLiked] = useState(false)

  if (!nft) {
    return (
      <main className="page-wrapper">
        <div className="container">
          <div className="not-found">
            <h2>NFT Not Found</h2>
            <p>The NFT you're looking for doesn't exist.</p>
            <button className="back-btn" onClick={() => navigate('/')}>
              <ArrowLeft size={20} />
              Back to Gallery
            </button>
          </div>
        </div>
      </main>
    )
  }

  const relatedNFTs = nftData
    .filter(n => n.category === nft.category && n.id !== nft.id)
    .slice(0, 4)

  const rarityColors = {
    common: '#808080',
    uncommon: '#00d97f',
    rare: '#00d9ff',
    epic: '#ff6b9d'
  }

  return (
    <main className="page-wrapper">
      <div className="container">
        {/* Back Button */}
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
          Back to Gallery
        </button>

        {/* Main Content */}
        <div className="details-wrapper">
          {/* Image Section */}
          <section className="details-image-section">
            <div className="image-container">
              <img src={nft.image} alt={nft.name} className="details-image" />
              <div className="rarity-badge-large" style={{ borderColor: rarityColors[nft.rarity] }}>
                <TrendingUp size={18} />
                <span>{nft.rarity}</span>
              </div>
            </div>
          </section>

          {/* Info Section */}
          <section className="details-info-section">
            {/* Header */}
            <div className="details-header">
              <div>
                <h1 className="details-title">{nft.name}</h1>
                <p className="details-artist">by {nft.artist}</p>
              </div>
              <button 
                className={`like-btn-large ${isLiked ? 'liked' : ''}`}
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart size={24} />
              </button>
            </div>

            {/* Description */}
            <div className="details-description">
              <h3>About this NFT</h3>
              <p>{nft.description}</p>
            </div>

            {/* Stats Grid */}
            <div className="details-stats">
              <div className="stat-card">
                <div className="stat-icon">
                  <Eye size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-label">Views</span>
                  <span className="stat-value">{nft.views.toLocaleString()}</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon liked">
                  <Heart size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-label">Likes</span>
                  <span className="stat-value">{nft.likes.toLocaleString()}</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <Zap size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-label">Collection</span>
                  <span className="stat-value">{nft.collection}</span>
                </div>
              </div>
            </div>

            {/* Metadata */}
            <div className="details-metadata">
              <div className="metadata-item">
                <span className="metadata-label">Category</span>
                <span className="metadata-value">{nft.category.replace('-', ' ').toUpperCase()}</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Rarity</span>
                <span className="metadata-value" style={{ color: rarityColors[nft.rarity] }}>
                  {nft.rarity.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Price Section */}
            <div className="details-price">
              <div>
                <span className="price-label">Current Price</span>
                <div className="price-display">
                  <span className="price-value">{nft.price}</span>
                  <span className="price-currency">{nft.currency}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="details-actions">
              <button className="btn-primary">
                <Zap size={20} />
                Buy Now
              </button>
              <button className="btn-secondary">
                <Share2 size={20} />
                Share
              </button>
            </div>
          </section>
        </div>

        {/* Related NFTs */}
        {relatedNFTs.length > 0 && (
          <section className="related-section">
            <h2>Related NFTs</h2>
            <div className="related-grid">
              {relatedNFTs.map(relatedNFT => (
                <div 
                  key={relatedNFT.id} 
                  className="related-card"
                  onClick={() => navigate(`/nft/${relatedNFT.id}`)}
                >
                  <img src={relatedNFT.image} alt={relatedNFT.name} />
                  <div className="related-card-content">
                    <h4>{relatedNFT.name}</h4>
                    <p>{relatedNFT.price} {relatedNFT.currency}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default NFTDetails
