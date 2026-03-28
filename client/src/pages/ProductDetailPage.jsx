import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProduct } from '../services/api.js';
import { useCart } from '../hooks/useCart.js';
import ImageCarousel from '../components/ImageCarousel/ImageCarousel.jsx';
import StarRating from '../components/StarRating/StarRating.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedMsg, setAddedMsg] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchProduct(id)
      .then(({ data }) => setProduct(data))
      .catch(() => setError('Product not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    await addToCart(product.id, quantity);
    setAddedMsg('Added to cart!');
    setTimeout(() => setAddedMsg(''), 2500);
  };

  const handleBuyNow = async () => {
    await addToCart(product.id, quantity);
    navigate('/cart');
  };

  if (loading) return <div className="pdp-loading">Loading…</div>;
  if (error) return <div className="pdp-error">{error}</div>;
  if (!product) return null;

  const inStock = product.stock_quantity > 0;

  return (
    <div className="pdp">
      {/* Breadcrumb */}
      <div className="pdp__breadcrumb">
        <button onClick={() => navigate(-1)} className="pdp__back">← Back</button>
        <span className="pdp__category">{product.category_name}</span>
      </div>

      <div className="pdp__layout">
        {/* Left — Image carousel */}
        <div className="pdp__images">
          <ImageCarousel images={product.image_urls} alt={product.name} />
        </div>

        {/* Middle — Product info */}
        <div className="pdp__info">
          <h1 className="pdp__name">{product.name}</h1>
          <StarRating
            rating={Number(product.rating)}
            reviewCount={product.review_count}
          />
          <hr className="pdp__divider" />
          <div className="pdp__price">{formatCurrency(product.price_paise)}</div>
          <div className="pdp__description">{product.description}</div>
          <div className={`pdp__stock ${inStock ? 'pdp__stock--in' : 'pdp__stock--out'}`}>
            {inStock ? `In Stock (${product.stock_quantity} available)` : 'Out of Stock'}
          </div>
        </div>

        {/* Right — Buy box */}
        <div className="buy-box">
          <div className="buy-box__price">{formatCurrency(product.price_paise)}</div>
          <div className="buy-box__delivery">
            FREE delivery on orders above ₹500
          </div>
          {inStock ? (
            <>
              <div className="buy-box__stock">In Stock</div>
              <div className="buy-box__qty-row">
                <label className="buy-box__qty-label" htmlFor="qty">Qty:</label>
                <select
                  id="qty"
                  className="buy-box__qty-select"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                >
                  {Array.from(
                    { length: Math.min(product.stock_quantity, 10) },
                    (_, i) => i + 1,
                  ).map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <button className="buy-box__btn buy-box__btn--cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button className="buy-box__btn buy-box__btn--buy" onClick={handleBuyNow}>
                Buy Now
              </button>
              {addedMsg && <div className="buy-box__added-msg">{addedMsg}</div>}
            </>
          ) : (
            <div className="buy-box__out">Currently unavailable</div>
          )}
        </div>
      </div>
    </div>
  );
}
