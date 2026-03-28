import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart.js';
import { formatCurrency } from '../../utils/formatCurrency.js';
import './CartItem.css';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const imgSrc = item.image_urls?.[0] || 'https://picsum.photos/seed/placeholder/80/80';

  return (
    <div className="cart-item">
      <Link to={`/products/${item.product_id}`} className="cart-item__img-link">
        <img
          src={imgSrc}
          alt={item.name}
          className="cart-item__img"
          onError={(e) => { e.target.src = 'https://picsum.photos/seed/fallback/80/80'; }}
        />
      </Link>

      <div className="cart-item__details">
        <Link to={`/products/${item.product_id}`} className="cart-item__name">
          {item.name}
        </Link>
        <div className="cart-item__price">{formatCurrency(item.price_paise)}</div>

        <div className="cart-item__qty">
          <button
            className="cart-item__qty-btn"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="cart-item__qty-value">{item.quantity}</span>
          <button
            className="cart-item__qty-btn"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item__subtotal">
        <div className="cart-item__subtotal-label">Subtotal</div>
        <div className="cart-item__subtotal-value">
          {formatCurrency(item.price_paise * item.quantity)}
        </div>
        <button
          className="cart-item__remove"
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
