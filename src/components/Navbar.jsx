import { Heart, Search, ShoppingBag, X } from 'lucide-react'

function Navbar({ cartCount, wishlistCount, onCartClick, searchQuery, onSearchChange }) {
  return (
    <header className="site-header">
      <div className="navbar container">
        <a className="brand" href="#" aria-label="VerveStore home">
          <span className="brand-mark">v.</span>
          <span>verve<span className="brand-light">store</span></span>
        </a>
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search for your next favorite..."
            aria-label="Search products"
          />
          {searchQuery && (
            <button type="button" className="search-clear" onClick={() => onSearchChange('')} aria-label="Clear search">
              <X size={15} />
            </button>
          )}
          <kbd>⌘ K</kbd>
        </label>
        <div className="nav-actions">
          <div className="wishlist-indicator" aria-label={`${wishlistCount} items in wishlist`}>
            <Heart size={20} />
            {wishlistCount > 0 && <span className="wishlist-count">{wishlistCount}</span>}
          </div>
          <button type="button" className="cart-button" onClick={onCartClick}>
            <ShoppingBag size={18} />
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
