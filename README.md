# 🎨 NFT Gallery

A modern, minimalist NFT gallery application built with React 18 and Vite. Showcase digital art and collectibles with advanced filtering, sorting, and detailed views.

## ✨ Features

- **Modern UI/UX**: Sleek, minimalist design with dark theme and vibrant accents
- **NFT Grid Display**: Responsive grid layout showcasing NFT cards with metadata
- **Filtering System**: Filter by category (Abstract, Digital Art, 3D Art, Generative) and rarity (Common, Uncommon, Rare, Epic)
- **Sorting Options**: Sort by popularity, newest, price (low to high), and price (high to low)
- **Search Functionality**: Search NFTs by name or artist
- **Detailed Pages**: Individual pages for each NFT with comprehensive information
- **Interactive Elements**: Like/unlike NFTs with animations and hover effects
- **Responsive Design**: Fully mobile-responsive layout
- **Performance**: Fast loading with Vite bundling
- **Smooth Animations**: CSS animations and transitions throughout

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Extract the project files** (if in a zip):
   ```bash
   unzip nft-gallery.zip
   cd nft-gallery
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - The app will automatically open at `http://localhost:5173`
   - If not, manually navigate to the URL in your browser

## 📖 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📁 Project Structure

```
nft-gallery/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with logo
│   │   ├── Header.css
│   │   ├── NFTCard.jsx         # Individual NFT card component
│   │   └── NFTCard.css
│   ├── pages/
│   │   ├── Gallery.jsx         # Main gallery with filters & sorting
│   │   ├── Gallery.css
│   │   ├── NFTDetails.jsx      # Detailed view for single NFT
│   │   └── NFTDetails.css
│   ├── data/
│   │   └── nftData.js          # Mock NFT data and categories
│   ├── App.jsx                 # Main app component with routing
│   ├── App.css
│   ├── index.css               # Global styles and design system
│   └── main.jsx                # React DOM entry point
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🎨 Design System

### Colors
- **Primary Dark**: `#0a0e27`
- **Primary Darker**: `#050812`
- **Light**: `#f5f5f7`
- **Accent**: `#00d9ff` (Cyan)
- **Success**: `#00d97f`
- **Error**: `#ff6b6b`

### Typography
- **Display Font**: Playfair Display (serif)
- **Body Font**: Segoe UI (sans-serif)

### Spacing System
- xs: 0.5rem (8px)
- sm: 1rem (16px)
- md: 1.5rem (24px)
- lg: 2rem (32px)
- xl: 3rem (48px)
- 2xl: 4rem (64px)

## 🔧 Customization

### Adding New NFTs

Edit `src/data/nftData.js` to add new NFT entries:

```javascript
{
  id: 13,
  name: "Your NFT Name",
  artist: "Artist Name",
  price: 2.5,
  currency: "ETH",
  image: "image-url",
  category: "abstract", // abstract, digital-art, 3d-art, generative
  rarity: "rare", // common, uncommon, rare, epic
  description: "NFT description",
  likes: 300,
  views: 5000,
  collection: "Collection Name"
}
```

### Modifying Colors

Update CSS variables in `src/index.css`:

```css
:root {
  --color-accent: #00d9ff; /* Change accent color */
  --color-dark: #0a0e27;   /* Change dark background */
  /* ... other colors ... */
}
```

### Adding New Categories

Update `src/data/nftData.js`:

```javascript
export const categories = [
  { id: 'photography', name: 'Photography', icon: 'camera' },
  // ... existing categories ...
]
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: 768px - 1024px
- Large Desktop: > 1024px

## 🚀 Production Build

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist/` directory. Deploy these files to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## 📦 Dependencies

- **React** (18.2.0): UI library
- **React Router DOM** (6.20.0): Client-side routing
- **React DOM** (18.2.0): React web rendering
- **Lucide React** (0.292.0): Icon library
- **Vite** (5.0.0): Build tool and dev server

## 🎯 Development Tips

### Adding a New Page

1. Create a new `.jsx` file in `src/pages/`
2. Create a corresponding `.css` file for styling
3. Add a route in `src/App.jsx`:

```javascript
<Route path="/new-page" element={<NewPage />} />
```

### Creating Reusable Components

1. Create component in `src/components/`
2. Import and use in pages:

```javascript
import MyComponent from '../components/MyComponent'
```

### Styling Best Practices

- Use CSS variables for consistency
- Use CSS Grid or Flexbox for layouts
- Mobile-first responsive design
- Avoid inline styles

## 🐛 Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 3000
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
```bash
npm run build
npm run preview
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Submit bug reports
- Propose new features
- Create pull requests with improvements

## 📧 Contact

For questions or support, please reach out through the contact section in the app.

---

**Happy Exploring! 🚀**

Built with ❤️ using React + Vite
