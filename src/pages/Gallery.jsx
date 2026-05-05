import React, { useState, useMemo } from 'react'
import { ChevronDown, Filter } from 'lucide-react'
import NFTCard from '../components/NFTCard'
import { nftData, categories, rarities } from '../data/nftData'
import './Gallery.css'

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedRarity, setSelectedRarity] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  // Filter and sort NFTs
  const filteredNFTs = useMemo(() => {
    let filtered = nftData

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(nft => nft.category === selectedCategory)
    }

    // Rarity filter
    if (selectedRarity !== 'all') {
      filtered = filtered.filter(nft => nft.rarity === selectedRarity)
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(nft =>
        nft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        nft.artist.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sorting
    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        sorted.reverse()
        break
      case 'popular':
      default:
        sorted.sort((a, b) => b.views - a.views)
        break
    }

    return sorted
  }, [selectedCategory, selectedRarity, sortBy, searchTerm])

  return (
    <main className="page-wrapper">
      <div className="container">
        {/* Hero Section */}
        <section className="gallery-hero">
          <h1>NFT Gallery</h1>
          <p>Discover extraordinary digital art and collectibles</p>
        </section>

        {/* Controls Section */}
        <section className="gallery-controls">
          {/* Search */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name or artist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Filter Toggle */}
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={20} />
            Filters
          </button>

          {/* Sort Dropdown */}
          <div className="sort-dropdown">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ChevronDown className="dropdown-icon" size={20} />
          </div>
        </section>

        {/* Filters Section */}
        {showFilters && (
          <section className="filters-section">
            {/* Categories */}
            <div className="filter-group">
              <h4 className="filter-title">Categories</h4>
              <div className="filter-options">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`filter-option ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Rarities */}
            <div className="filter-group">
              <h4 className="filter-title">Rarity</h4>
              <div className="filter-options">
                {rarities.map(rarity => (
                  <button
                    key={rarity.id}
                    className={`filter-option ${selectedRarity === rarity.id ? 'active' : ''}`}
                    onClick={() => setSelectedRarity(rarity.id)}
                  >
                    {rarity.name}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Results Info */}
        <section className="results-info">
          <p>
            Showing <span className="highlight">{filteredNFTs.length}</span> of <span className="highlight">{nftData.length}</span> NFTs
          </p>
        </section>

        {/* NFT Grid */}
        {filteredNFTs.length > 0 ? (
          <section className="nft-grid">
            {filteredNFTs.map((nft, index) => (
              <div key={nft.id} style={{ '--item-index': index }}>
                <NFTCard nft={nft} />
              </div>
            ))}
          </section>
        ) : (
          <section className="no-results">
            <div className="no-results-content">
              <h2>No NFTs Found</h2>
              <p>Try adjusting your filters or search term</p>
              <button 
                className="reset-btn"
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedRarity('all')
                  setSearchTerm('')
                }}
              >
                Reset Filters
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default Gallery
