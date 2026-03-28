import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrder } from '../services/api.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import './OrderConfirmationPage.css';

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrder(id)
      .then(({ data }) => setOrder(data))
      .catch(() => setError('Order not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="ocp-loading">Loading order…</div>;
  if (error) return <div className="ocp-error">{error}</div>;
  if (!order) return null;

  return (
    <div className="ocp">
      <div className="ocp__banner">
        <span className="ocp__check">✅</span>
        <div>
          <h1 className="ocp__heading">Order Placed!</h1>
          <p className="ocp__subheading">
            Thank you for your order. Your order ID is{' '}
            <strong className="ocp__order-id">{order.id}</strong>
          </p>
        </div>
      </div>

      <div className="ocp__layout">
        {/* Order details */}
        <div className="ocp__details">
          <h2 className="ocp__section-title">Order Details</h2>
          <div className="ocp__info-row">
            <span>Status</span>
            <span className="ocp__status">{order.status}</span>
          </div>
          <div className="ocp__info-row">
            <span>Shipping to</span>
            <span>{order.shipping_address}</span>
          </div>
          <div className="ocp__info-row">
            <span>Placed on</span>
            <span>{new Date(order.created_at).toLocaleDateString('en-IN')}</span>
          </div>

          <h2 className="ocp__section-title ocp__section-title--mt">Items</h2>
          <div className="ocp__items">
            {order.items?.map((item) => (
              <div key={item.id} className="ocp__item">
                <img
                  src={item.image_urls?.[0] || 'https://picsum.photos/seed/placeholder/60/60'}
                  alt={item.name}
                  className="ocp__item-img"
                  onError={(e) => { e.target.src = 'https://picsum.photos/seed/fallback/60/60'; }}
                />
                <div className="ocp__item-info">
                  <Link to={`/products/${item.product_id}`} className="ocp__item-name">
                    {item.name}
                  </Link>
                  <div className="ocp__item-meta">
                    {formatCurrency(item.unit_price_paise)} × {item.quantity}
                  </div>
                </div>
                <div className="ocp__item-total">
                  {formatCurrency(item.unit_price_paise * item.quantity)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="order-summary">
          <h2 className="order-summary__title">Order Summary</h2>
          <div className="order-summary__row">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal_paise)}</span>
          </div>
          <div className="order-summary__row">
            <span>Shipping</span>
            <span className="order-summary__free">FREE</span>
          </div>
          <div className="order-summary__row order-summary__row--total">
            <span>Total</span>
            <span>{formatCurrency(order.total_paise)}</span>
          </div>
          <Link to="/" className="ocp__continue-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
