import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart.js';
import StarRating from '../StarRating/StarRating.jsx';
import { formatCurrency } from '../../utils/formatCurrency.js';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [imgSrc, setImgSrc] = useState(
    product.image_urls?.[0] || 'https://picsum.photos/seed/placeholder/300/300',
  );

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product.id, 1);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card__img-wrap">
        <img
          src={imgSrc}
          alt={product.name}
          className="product-card__img"
          onError={() => setImgSrc('https://picsum.photos/seed/fallback/300/300')}
        />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>
        <StarRating rating={Number(product.rating)} reviewCount={product.review_count} />
        <div className="product-card__price">{formatCurrency(product.price_paise)}</div>
        <button
          className="product-card__btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
}
