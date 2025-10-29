import React from 'react';

const FilterPanel = React.memo(({ categories, selectedCategory, onCategoryChange }) => (
  <div className="glass rounded-xl p-6 h-fit card-hover">
    <h3 className="text-lg font-semibold text-primary mb-6 text-center">Categories</h3>
    <div className="space-y-2">
      {categories.map(category => (
        <button
          key={category}
          className={`w-full px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-primary text-white shadow-md'
              : 'bg-gray-50 hover:bg-primary/10 hover:text-primary'
          }`}
          onClick={() => onCategoryChange(category)}
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  </div>
));

export default FilterPanel;