import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart.js';
import { placeOrder } from '../services/api.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { cartItems, cartTotal, refetchCart } = useCart();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shippingAddress.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const { data: order } = await placeOrder(shippingAddress);
      await refetchCart();
      navigate(`/orders/${order.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page checkout-page--empty">
        <p>Your cart is empty.</p>
        <button onClick={() => navigate('/')}>Go Shopping</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1 className="checkout-page__heading">Checkout</h1>

      <div className="checkout-page__layout">
        {/* Shipping form */}
        <div className="checkout-page__form-wrap">
          <h2 className="checkout-page__section-title">Shipping Address</h2>
          <form className="checkout-form" onSubmit={handleSubmit}>
            <textarea
              className="checkout-form__textarea"
              rows={4}
              placeholder="Enter your full shipping address…"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              required
            />
            {error && <div className="checkout-form__error">{error}</div>}
            <button
              className="checkout-form__submit"
              type="submit"
              disabled={loading || !shippingAddress.trim()}
            >
              {loading ? 'Placing order…' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* Order summary */}
        <div className="order-summary">
          <h2 className="order-summary__title">Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item.id} className="order-summary__item">
              <span className="order-summary__item-name">
                {item.name} × {item.quantity}
              </span>
              <span>{formatCurrency(item.price_paise * item.quantity)}</span>
            </div>
          ))}
          <div className="order-summary__row order-summary__row--total">
            <span>Total</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
