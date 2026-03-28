import './StarRating.css';

export default function StarRating({ rating, reviewCount }) {
  const MAX = 5;
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = MAX - full - half;

  return (
    <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: full }).map((_, i) => (
        <span key={`f${i}`} className="star star--full">★</span>
      ))}
      {half === 1 && <span className="star star--half">⯨</span>}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`e${i}`} className="star star--empty">☆</span>
      ))}
      {reviewCount !== undefined && (
        <span className="star-rating__count">({reviewCount.toLocaleString('en-IN')})</span>
      )}
    </div>
  );
}
