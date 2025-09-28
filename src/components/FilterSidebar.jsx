import React from 'react';

const FilterSidebar = ({ 
  categories, 
  priceRanges, 
  selectedCategories, 
  selectedPriceRange,
  onCategoryChange, 
  onPriceRangeChange,
  onClearFilters,
  onSaveFilters 
}) => {
  return (
    <aside className="filters-sidebar">
      <div className="filter-group">
        <h3>Category</h3>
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
        <h3>Price range</h3>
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
    </aside>
  );
};

export default FilterSidebar;