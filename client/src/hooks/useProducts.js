import { useState, useEffect, useCallback } from 'react';
import { fetchProducts, fetchCategories } from '../services/api.js';

export function useProducts(initialParams = {}) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const loadProducts = useCallback(async (queryParams) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await fetchProducts(queryParams);
      setProducts(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts(params);
  }, [params, loadProducts]);

  useEffect(() => {
    fetchCategories()
      .then(({ data }) => setCategories(data))
      .catch(() => {});
  }, []);

  return { products, categories, pagination, loading, error, setParams };
}
