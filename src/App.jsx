import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, Check, Sparkles } from 'lucide-react'
import { products } from './data/products'
import Navbar from './components/Navbar'
import CategoryTabs from './components/CategoryTabs'
import ProductCard from './components/ProductCard'
import CartDrawer from './components/CartDrawer'
import './App.css'

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error)
    return fallback
  }
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('Featured')
  const [cart, setCart] = useState(() => readStorage('vervestore-cart', {}))
  const [wishlist, setWishlist] = useState(() => readStorage('vervestore-wishlist', []))
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('vervestore-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('vervestore-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const visibleProducts = products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchesSearch = !query || `${product.name} ${product.category}`.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })

    if (sortBy === 'Price: Low to High') visibleProducts.sort((a, b) => a.price - b.price)
    if (sortBy === 'Top Rated') visibleProducts.sort((a, b) => b.rating - a.rating)
    return visibleProducts
  }, [selectedCategory, searchQuery, sortBy])

  const updateQuantity = (productId, change) => {
    setCart((currentCart) => {
      const nextQuantity = (currentCart[productId] || 0) + change
      const nextCart = { ...currentCart }
      if (nextQuantity <= 0) delete nextCart[productId]
      else nextCart[productId] = nextQuantity
      return nextCart
    })
  }

  const toggleWishlist = (productId) => {
    setWishlist((currentWishlist) => currentWishlist.includes(productId)
      ? currentWishlist.filter((id) => id !== productId)
      : [...currentWishlist, productId])
  }

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)

  const shopBestsellers = () => {
    setSelectedCategory('All')
    setSortBy('Featured')
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <div className="announcement">
        <Sparkles size={14} aria-hidden="true" />
        <span>New Season Drop</span>
        <span className="announcement-divider">·</span>
        <span>Free delivery on orders over ₹999</span>
      </div>
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <section className="hero container" aria-label="New season collection">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> DESIGNED FOR YOUR EVERYDAY</p>
            <h1>Everyday gear<br />built to <span>last.</span></h1>
            <p className="hero-description">Thoughtful tech and desk essentials that make every day feel a little more considered.</p>
            <button type="button" className="hero-cta" onClick={shopBestsellers}>
              Shop bestsellers <ArrowDown size={16} aria-hidden="true" />
            </button>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true">
                <span>J</span><span>M</span><span>A</span><span>R</span>
              </div>
              <p><strong>Loved by 12,000+</strong><br />everyday explorers</p>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1100"
              alt="Minimal workspace with laptop and everyday tech"
            />
            <div className="hero-float-card">
              <span className="float-icon"><Check size={16} /></span>
              <div><strong>Good gear. Better days.</strong><small>Made to move with you</small></div>
            </div>
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
          </div>
        </section>

        <section className="catalog container" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE VERVE EDIT</p>
              <h2>Find your new <span>favorite.</span></h2>
              <p className="section-subtitle">A little upgrade goes a long way.</p>
            </div>
            <div className="catalog-note"><span className="availability-dot" /> Curated essentials, ready to ship</div>
          </div>
          <CategoryTabs
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={cart[product.id] || 0}
                  isWishlisted={wishlist.includes(product.id)}
                  onQuantityChange={(change) => updateQuantity(product.id, change)}
                  onWishlistToggle={() => toggleWishlist(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-search">
              <div className="empty-search-icon">⌕</div>
              <h3>No gear found just yet</h3>
              <p>Try another search or explore all of our everyday essentials.</p>
              <button type="button" onClick={() => { setSearchQuery(''); setSelectedCategory('All') }}>Show all products</button>
            </div>
          )}
          <div className="collection-note"><Sparkles size={15} /> Good things, picked with purpose.</div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#" aria-label="VerveStore home"><span className="brand-mark">v.</span>verve<span>store</span></a>
          <p>Useful things for your everyday.</p>
          <span>© 2025 VerveStore. Made for your day.</span>
        </div>
      </footer>

      {toast && <div className="toast" role="status"><Check size={17} />{toast}</div>}
      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onQuantityChange={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false)
          setToast('Your checkout is ready — thanks for shopping VerveStore!')
        }}
      />
    </div>
  )
}

export default App
