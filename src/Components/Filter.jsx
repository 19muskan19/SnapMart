import './Filter.css'

function Filter({ categories, selectedCategory, maxPrice, onCategoryChange, onPriceChange }) {
  return (
    <div className="filter-container">
      <h2 className="filter-title">Filters</h2>
      
      <div className="filter-section">
        <h3>Category</h3>
        <select 
          className="filter-select"
          value={selectedCategory} 
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h3>Max Price:{maxPrice} Rs</h3>
        <input
          type="range"
          min="0"
          max="20000"
          value={maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="filter-slider"
        />
      </div>
    </div>
  )
}

export default Filter
