import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import MainProduct from './components/MainProduct';
import PhotographySection from './components/PhotographySection';
import MobileFilterModal from './components/MobileFilterModal';

// Product data based on the HTML version
const products = [
  {
    id: 1,
    name: "Red Bench",
    category: "people",
    price: 3.89,
    image: "/img 1.png",
    bestSeller: true
  },
  {
    id: 2,
    name: "Egg Balloon",
    category: "food",
    price: 93.89,
    image: "/img 2.png",
    bestSeller: false
  },
  {
    id: 3,
    name: "Man",
    category: "people",
    price: 100.00,
    image: "/img 3.png",
    bestSeller: false
  },
  {
    id: 4,
    name: "Architecture",
    category: "landmarks",
    price: 101.00,
    image: "/img 4.png",
    bestSeller: false
  },
  {
    id: 5,
    name: "Egg Balloon",
    category: "food",
    price: 93.89,
    image: "/img 2.png",
    bestSeller: false
  },
  {
    id: 6,
    name: "Architecture",
    category: "landmarks",
    price: 101.00,
    image: "/img 4.png",
    bestSeller: false
  }
];

// Featured product (Samurai King Resting)
const featuredProduct = {
  id: 0,
  title: "Samurai King Resting",
  category: "Pets",
  price: 10000.00,
  image: "/HeroPup.png",
  description: "So how did the classical Latin become so incoherent? According to McClintock, a 15th century typesetter likely scrambled part of Cicero's De Finibus in order to provide placeholder text to mockup various fonts for a type specimen book.So how did the classical Latin become so incoherent? According to McClintock, a 15th century typesetter likely scrambled part of Cicero's De Finibus in order to provide placeholder text to mockup various fonts for a type specimen book.So how did the classical Latin become so incoherent? According to McClintock."
};

const categories = ["People", "Premium", "Pets", "Food", "Landmarks", "Cities", "Nature"];
const priceRanges = [
  { label: "Lower than $20", value: "under20", min: 0, max: 20 },
  { label: "$20 - $100", value: "20-100", min: 20, max: 100 },
  { label: "$100 - $200", value: "100-200", min: 100, max: 200 },
  { label: "More than $200", value: "over200", min: 200, max: Infinity }
];

function App() {
  const [selectedCategories, setSelectedCategories] = useState(["pets", "food", "landmarks"]);
  const [selectedPriceRange, setSelectedPriceRange] = useState([]);
  const [currentPage, setCurrentPage] = useState(2);
  const [sortBy, setSortBy] = useState("price");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 0,
      name: "Samurai King Resting",
      category: "pets",
      price: 10000.00,
      image: "/HeroPup.png",
      quantity: 1
    }
  ]);

  const itemsPerPage = 6;

  // Filter products based on selected filters
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }

      // Price range filter
      if (selectedPriceRange.length > 0) {
        const priceMatch = selectedPriceRange.some(rangeValue => {
          const range = priceRanges.find(r => r.value === rangeValue);
          return range && product.price >= range.min && product.price <= range.max;
        });
        if (!priceMatch) return false;
      }

      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'price':
          return a.price - b.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return filtered;
  }, [selectedCategories, selectedPriceRange, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handlePriceRangeChange = (range) => {
    setSelectedPriceRange(prev => 
      prev.includes(range) 
        ? prev.filter(r => r !== range)
        : [...prev, range]
    );
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRange([]);
    setCurrentPage(1);
  };

  const handleSaveFilters = () => {
    setIsMobileFilterOpen(false);
  };

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(prev => 
        prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const handleOpenMobileFilter = () => {
    setIsMobileFilterOpen(true);
  };

  const handleCloseMobileFilter = () => {
    setIsMobileFilterOpen(false);
  };

  return (
    <div className="App">
      <Header 
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />
      
      <MainProduct 
        product={featuredProduct}
        onAddToCart={handleAddToCart}
      />
      
      <PhotographySection
        products={products}
        filteredProducts={filteredProducts}
        categories={categories}
        priceRanges={priceRanges}
        selectedCategories={selectedCategories}
        selectedPriceRange={selectedPriceRange}
        currentPage={currentPage}
        totalPages={totalPages}
        sortBy={sortBy}
        onCategoryChange={handleCategoryChange}
        onPriceRangeChange={handlePriceRangeChange}
        onClearFilters={handleClearFilters}
        onSaveFilters={handleSaveFilters}
        onPageChange={handlePageChange}
        onSortChange={handleSortChange}
        onAddToCart={handleAddToCart}
        onOpenMobileFilter={handleOpenMobileFilter}
      />

      <MobileFilterModal
        isOpen={isMobileFilterOpen}
        onClose={handleCloseMobileFilter}
        categories={categories}
        priceRanges={priceRanges}
        selectedCategories={selectedCategories}
        selectedPriceRange={selectedPriceRange}
        onCategoryChange={handleCategoryChange}
        onPriceRangeChange={handlePriceRangeChange}
        onClearFilters={handleClearFilters}
        onSaveFilters={handleSaveFilters}
      />
    </div>
  );
}

export default App;