# BEJAMAS_ Photography E-commerce Website

A React.js photography e-commerce website built with Bun and Vite, converted from HTML/CSS/JS to React components.

## Features

- **Featured Product Section**: Large display for "Samurai King Resting" with detailed information
- **Product Grid**: Responsive grid showing photography products with black card design
- **Advanced Filtering**: Filter by category and price range with checkbox controls
- **Mobile Filter Modal**: Full-screen mobile filter interface
- **Shopping Cart**: Dropdown cart with item management
- **Pagination**: Navigate through products with page controls
- **Sorting**: Sort products by price, name, or category
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean black and white design with hover effects

## Tech Stack

- **React 19** - Frontend framework
- **Bun** - Package manager and runtime
- **Vite** - Build tool and development server
- **CSS3** - Modern styling with animations

## Getting Started

1. Install dependencies:
   ```bash
   bun install
   ```

2. Start the development server:
   ```bash
   bun run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx              # Header with cart dropdown
│   ├── MainProduct.jsx          # Featured product section
│   ├── ProductCard.jsx          # Product cards with black design
│   ├── PhotographySection.jsx   # Main products section
│   ├── FilterSidebar.jsx        # Desktop filter sidebar
│   ├── MobileFilterModal.jsx    # Mobile filter modal
│   └── Pagination.jsx          # Pagination controls
├── App.jsx                     # Main application component
├── main.jsx                   # Application entry point
└── index.css                  # Global styles
```

## Key Features Implemented

### 🎨 **Design Features**
- **Black Product Cards**: Modern black cards with white text
- **Best Seller Labels**: Special labels for featured products
- **Cart Dropdown**: Interactive cart with item management
- **Mobile Filter Modal**: Full-screen mobile filtering experience
- **Responsive Layout**: Adapts to all screen sizes

### 🛒 **Shopping Features**
- **Add to Cart**: Click product cards to add items
- **Cart Management**: View, clear cart items
- **Cart Counter**: Dynamic cart item count in header
- **Featured Product**: Special section for main product

### 🔍 **Filtering & Sorting**
- **Category Filters**: People, Premium, Pets, Food, Landmarks, Cities, Nature
- **Price Range Filters**: Under $20, $20-$100, $100-$200, Over $200
- **Sorting Options**: By price, name, or category
- **Real-time Filtering**: Instant results as you select filters

### 📱 **Mobile Experience**
- **Mobile Filter Modal**: Touch-friendly filter interface
- **Responsive Grid**: Adapts to screen size
- **Touch Interactions**: Optimized for mobile devices

## Sample Products

The application includes sample photography products:
- **Samurai King Resting** ($10,000) - Featured product
- **Red Bench** ($3.89) - People category with "Best Seller" label
- **Egg Balloon** ($93.89) - Food category
- **Man** ($100.00) - People category
- **Architecture** ($101.00) - Landmarks category

## Component Architecture

### State Management
- **React Hooks**: useState for local state management
- **useMemo**: Optimized filtering and sorting
- **Props**: Component communication

### Key Components
1. **Header**: Cart functionality with dropdown
2. **MainProduct**: Featured product display
3. **PhotographySection**: Main products grid with filters
4. **ProductCard**: Individual product display
5. **MobileFilterModal**: Mobile filter interface

## Browser Support

This application works in all modern browsers that support:
- ES6+ features
- CSS Grid
- CSS Flexbox
- CSS Custom Properties

## Development

The project uses modern React patterns:
- Functional components with hooks
- Component composition
- Props-based communication
- Responsive CSS design
- Modern JavaScript features

## Build & Deploy

To build for production:
```bash
bun run build
```

To preview the production build:
```bash
bun run preview
```
