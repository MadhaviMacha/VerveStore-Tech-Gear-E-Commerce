import { useEffect } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { products } from '../data/products'

const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

function CartDrawer({ isOpen, cart, onClose, onQuantityChange, onCheckout }) {
  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const items = products.filter((product) => cart[product.id] > 0)
  const subtotal = items.reduce((total, product) => total + product.price * cart[product.id], 0)
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 99
  const total = subtotal + delivery

  return (
    <>
      <div className={`drawer-backdrop${isOpen ? ' visible' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`cart-drawer${isOpen ? ' open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden={!isOpen} inert={!isOpen}>
        <div className="drawer-header">
          <div>
            <p className="drawer-kicker">YOUR GOOD FINDS</p>
            <h2 id="cart-title">Your cart <span>({items.reduce((sum, item) => sum + cart[item.id], 0)})</span></h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close cart"><X size={19} /></button>
        </div>

        {items.length > 0 ? (
          <>
            <div className="cart-items">
              {items.map((product) => (
                <article className="cart-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="cart-item-details">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <strong>{formatPrice(product.price)}</strong>
                    <div className="cart-item-bottom">
                      <div className="quantity-stepper small-stepper">
                        <button type="button" onClick={() => onQuantityChange(product.id, -1)} aria-label={`Remove one ${product.name}`}><Minus size={13} /></button>
                        <span>{cart[product.id]}</span>
                        <button type="button" onClick={() => onQuantityChange(product.id, 1)} aria-label={`Add one ${product.name}`}><Plus size={13} /></button>
                      </div>
                      <button type="button" className="remove-item" onClick={() => onQuantityChange(product.id, -cart[product.id])} aria-label={`Remove ${product.name}`}><Trash2 size={15} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <div><span>Delivery</span><strong className={delivery === 0 ? 'free-delivery' : ''}>{delivery === 0 ? 'FREE' : formatPrice(delivery)}</strong></div>
              <p className="delivery-hint">{delivery === 0 ? 'Nice! Your delivery is on us.' : `Add ${formatPrice(999 - subtotal)} more for free delivery.`}</p>
              <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
              <button type="button" className="checkout-button" onClick={onCheckout}>Proceed to checkout <ArrowRight size={17} /></button>
              <button type="button" className="continue-shopping" onClick={onClose}>Continue shopping</button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <span className="empty-cart-icon"><ShoppingBag size={25} /></span>
            <h3>Your cart is taking a breather</h3>
            <p>Find something useful for your everyday.</p>
            <button type="button" className="checkout-button" onClick={onClose}>Explore the collection <ArrowRight size={16} /></button>
          </div>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
