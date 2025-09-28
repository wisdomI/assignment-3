import React from 'react';
import ProductCard from './ProductCard';
import FilterSidebar from './FilterSidebar';
import Pagination from './Pagination';

const PhotographySection = ({
  products,
  filteredProducts,
  categories,
  priceRanges,
  selectedCategories,
  selectedPriceRange,
  currentPage,
  totalPages,
  sortBy,
  onCategoryChange,
  onPriceRangeChange,
  onClearFilters,
  onSaveFilters,
  onPageChange,
  onSortChange,
  onAddToCart,
  onOpenMobileFilter
}) => {
  return (
    <section className="photography-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-bold">Photography</span>
            <span className="title-light">/ Premium Photos</span>
          </h2>
          <div className="header-controls">
            <button className="mobile-filter-btn" onClick={onOpenMobileFilter}>
              <img src="/FilterToggle.png" alt="Filter" width="24" height="24" />
            </button>
            <div className="sort-dropdown">
              <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
                <option value="price">Price</option>
                <option value="name">Name</option>
                <option value="category">Category</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="content-layout">
          {/* Filters Sidebar */}
          <FilterSidebar
            categories={categories}
            priceRanges={priceRanges}
            selectedCategories={selectedCategories}
            selectedPriceRange={selectedPriceRange}
            onCategoryChange={onCategoryChange}
            onPriceRangeChange={onPriceRangeChange}
            onClearFilters={onClearFilters}
            onSaveFilters={onSaveFilters}
          />
          
          {/* Products Grid */}
          <main className="products-grid">
            {filteredProducts
              .slice((currentPage - 1) * 6, currentPage * 6)
              .map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
          </main>
        </div>
        
        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </section>
  );
};

export default PhotographySection;
