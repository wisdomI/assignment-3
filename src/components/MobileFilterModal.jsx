import React from 'react';

const MobileFilterModal = ({
  isOpen,
  onClose,
  categories,
  priceRanges,
  selectedCategories,
  selectedPriceRange,
  onCategoryChange,
  onPriceRangeChange,
  onClearFilters,
  onSaveFilters
}) => {
  if (!isOpen) return null;

  return (
    <div className="mobile-filter-overlay active" onClick={onClose}>
      <div className="mobile-filter-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mobile-filter-header">
          <h3 className="mobile-filter-title">Filter</h3>
          <button className="mobile-filter-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="mobile-filter-content">
          <div className="filter-group">
            <h4>Category</h4>
            <div className="checkbox-group">
              {categories.map(category => (
                <label key={category} className="checkbox-label">
                  <input
                    type="checkbox"
                    name="category"
                    value={category.toLowerCase()}
                    checked={selectedCategories.includes(category.toLowerCase())}
                    onChange={() => onCategoryChange(category.toLowerCase())}
                  />
                  <span className="checkmark"></span>
                  {category}
                </label>
              ))}
            </div>
          </div>
          
          <div className="filter-group">
            <h4>Price range</h4>
            <div className="checkbox-group">
              {priceRanges.map(range => (
                <label key={range.label} className="checkbox-label">
                  <input
                    type="checkbox"
                    name="price"
                    value={range.value}
                    checked={selectedPriceRange.includes(range.value)}
                    onChange={() => onPriceRangeChange(range.value)}
                  />
                  <span className="checkmark"></span>
                  {range.label}
                </label>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mobile-filter-actions">
          <button className="clear-btn" onClick={onClearFilters}>
            CLEAR
          </button>
          <button className="save-btn" onClick={onSaveFilters}>
            SAVE
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileFilterModal;
