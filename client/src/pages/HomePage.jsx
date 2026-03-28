import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import ProductCard from '../components/ProductCard/ProductCard.jsx';
import './HomePage.css';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || '',
  );
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('search') || '',
  );
  const [page, setPage] = useState(1);

  const { products, categories, pagination, loading, error, setParams } =
    useProducts({
      search: searchQuery,
      category: selectedCategory,
      page,
      limit: 12,
    });

  // Sync URL params with state
  useEffect(() => {
    const newParams = {};
    if (searchQuery) newParams.search = searchQuery;
    if (selectedCategory) newParams.category = selectedCategory;
    if (page > 1) newParams.page = page;
    setSearchParams(newParams, { replace: true });
  }, [searchQuery, selectedCategory, page, setSearchParams]);

  // Re-run query when filters change
  useEffect(() => {
    setParams({ search: searchQuery, category: selectedCategory, page, limit: 12 });
  }, [searchQuery, selectedCategory, page, setParams]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setPage(1);
  };

  const handleSearchFromUrl = () => {
    const q = searchParams.get('search') || '';
    if (q !== searchQuery) {
      setSearchQuery(q);
      setPage(1);
    }
  };

  // Update search from URL when it changes (e.g. from Navbar search)
  useEffect(() => {
    handleSearchFromUrl();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="home-page">
      {/* Category filter bar */}
      <div className="home-page__filters">
        <button
          className={`filter-btn ${!selectedCategory ? 'filter-btn--active' : ''}`}
          onClick={() => handleCategoryChange('')}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-btn ${selectedCategory === cat.slug ? 'filter-btn--active' : ''}`}
            onClick={() => handleCategoryChange(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search summary */}
      {(searchQuery || selectedCategory) && (
        <div className="home-page__summary">
          {searchQuery && <span>Results for &ldquo;<strong>{searchQuery}</strong>&rdquo;</span>}
          {selectedCategory && (
            <span> in <strong>{categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory}</strong></span>
          )}
          {pagination && <span> — {pagination.total} item{pagination.total !== 1 ? 's' : ''}</span>}
          &nbsp;
          <button
            className="home-page__clear-btn"
            onClick={() => { setSearchQuery(''); handleCategoryChange(''); }}
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Product grid */}
      {loading && <div className="home-page__loading">Loading products…</div>}
      {error && <div className="home-page__error">{error}</div>}

      {!loading && !error && products.length === 0 && (
        <div className="home-page__empty">No products found.</div>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-grid__cell">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="home-page__pagination">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="pagination-btn"
          >
            ← Previous
          </button>
          <span className="pagination-info">
            Page {page} of {pagination.totalPages}
          </span>
          <button
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="pagination-btn"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
