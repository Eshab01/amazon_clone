import { useState } from 'react';
import './ImageCarousel.css';

export default function ImageCarousel({ images = [], alt = 'Product image' }) {
  const [current, setCurrent] = useState(0);
  const [imgSrc, setImgSrc] = useState(images);

  if (!imgSrc.length) {
    return (
      <div className="carousel">
        <img
          src="https://picsum.photos/seed/placeholder/500/500"
          alt={alt}
          className="carousel__main-img"
        />
      </div>
    );
  }

  const handleError = (index) => {
    setImgSrc((prev) => {
      const updated = [...prev];
      updated[index] = `https://picsum.photos/seed/fallback${index}/500/500`;
      return updated;
    });
  };

  return (
    <div className="carousel">
      <div className="carousel__main">
        <img
          src={imgSrc[current]}
          alt={alt}
          className="carousel__main-img"
          onError={() => handleError(current)}
        />
      </div>
      {imgSrc.length > 1 && (
        <div className="carousel__thumbs">
          {imgSrc.map((url, i) => (
            <button
              key={i}
              className={`carousel__thumb-btn ${i === current ? 'carousel__thumb-btn--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`View image ${i + 1}`}
            >
              <img
                src={url}
                alt={`${alt} thumbnail ${i + 1}`}
                className="carousel__thumb-img"
                onError={() => handleError(i)}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
