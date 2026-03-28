import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart.js';
import CartItem from '../components/CartItem/CartItem.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';
import './CartPage.css';

export default function CartPage() {
  const { cartItems, cartTotal, loading, error, emptyCart } = useCart();
  const navigate = useNavigate();

  if (loading) return <div className="cart-page__loading">Loading cart…</div>;
  if (error) return <div className="cart-page__error">{error}</div>;

  return (
    <div className="cart-page">
      <h1 className="cart-page__heading">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="cart-page__empty">
          <p>Your cart is empty.</p>
          <button className="cart-page__shop-btn" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-page__layout">
          {/* Items column */}
          <div className="cart-page__items">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
            <div className="cart-page__subtotal">
              Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items):&nbsp;
              <strong>{formatCurrency(cartTotal)}</strong>
            </div>
          </div>

          {/* Order summary */}
          <div className="order-summary">
            <h2 className="order-summary__title">Order Summary</h2>
            <div className="order-summary__row">
              <span>Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="order-summary__row">
              <span>Shipping</span>
              <span className="order-summary__free">FREE</span>
            </div>
            <div className="order-summary__row order-summary__row--total">
              <span>Total</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <button
              className="order-summary__checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
            <button className="order-summary__clear-btn" onClick={emptyCart}>
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
