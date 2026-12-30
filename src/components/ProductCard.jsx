import { Heart, Minus, Plus, Star } from 'lucide-react'

const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

function ProductCard({ product, quantity, isWishlisted, onQuantityChange, onWishlistToggle }) {
  return (
    <article className="product-card">
      <div className={`product-image-wrap tone-${product.tone}`}>
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className={`product-badge${product.badge === 'Bestseller' ? ' badge-bestseller' : ''}${product.badge === 'New' ? ' badge-new' : ''}`}>{product.badge}</span>}
        <button
          type="button"
          className={`wishlist-button${isWishlisted ? ' wishlisted' : ''}`}
          onClick={onWishlistToggle}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
        >
          <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 title={product.name}>{product.name}</h3>
        <div className="product-rating" aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}>
          <Star size={14} fill="currentColor" />
          <strong>{product.rating}</strong>
          <span>({product.reviews})</span>
        </div>
        <div className="product-purchase">
          <div className="product-prices">
            <strong>{formatPrice(product.price)}</strong>
            {product.mrp && <del>{formatPrice(product.mrp)}</del>}
          </div>
          {quantity > 0 ? (
            <div className="quantity-stepper" aria-label={`Quantity ${quantity}`}>
              <button type="button" onClick={() => onQuantityChange(-1)} aria-label={`Remove one ${product.name}`}><Minus size={14} /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => onQuantityChange(1)} aria-label={`Add one ${product.name}`}><Plus size={14} /></button>
            </div>
          ) : (
            <button type="button" className="add-button" onClick={() => onQuantityChange(1)}>Add to cart <Plus size={14} /></button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
