import { SlidersHorizontal } from 'lucide-react'
import { products } from '../data/products'

const categories = ['All', 'Audio', 'Keyboards', 'Accessories', 'Bags', 'Desk Gear']

function CategoryTabs({ selectedCategory, onCategoryChange, sortBy, onSortChange }) {
  const countForCategory = (category) => category === 'All'
    ? products.length
    : products.filter((product) => product.category === category).length

  return (
    <div className="catalog-toolbar">
      <div className="category-tabs" role="tablist" aria-label="Product categories">
        {categories.map((category) => (
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`category-tab${selectedCategory === category ? ' active' : ''}`}
            key={category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
            <span className="category-count">{countForCategory(category)}</span>
          </button>
        ))}
      </div>
      <label className="sort-control">
        <SlidersHorizontal size={15} aria-hidden="true" />
        <span>Sort by</span>
        <select value={sortBy} onChange={(event) => onSortChange(event.target.value)} aria-label="Sort products">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Top Rated</option>
        </select>
      </label>
    </div>
  )
}

export default CategoryTabs
