import { useState, useCallback } from 'react';
import { searchImages } from '../api';

export function useImageSearch() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const search = useCallback(async (searchQuery, options = {}) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setQuery(searchQuery);
    setSearchPerformed(true);

    const currentPage = options.page || 1;
    setPage(currentPage);

    try {
      const data = await searchImages(searchQuery, {
        ...options,
        page: currentPage,
      });

      setImages(data.data || []);
      setTotalCount(data.total_count || 0);
      
      const perPage = options.perPage || 20;
      setTotalPages(Math.ceil((data.total_count || 0) / perPage));
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setImages([]);
      setTotalCount(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, []);

  const nextPage = useCallback((searchQuery, options = {}) => {
    const newPage = page + 1;
    search(searchQuery, { ...options, page: newPage });
  }, [page, search]);

  const prevPage = useCallback((searchQuery, options = {}) => {
    const newPage = Math.max(1, page - 1);
    search(searchQuery, { ...options, page: newPage });
  }, [page, search]);

  return {
    images,
    loading,
    error,
    query,
    page,
    totalCount,
    totalPages,
    searchPerformed,
    search,
    nextPage,
    prevPage,
  };
}
