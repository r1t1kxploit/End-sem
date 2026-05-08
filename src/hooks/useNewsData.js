import { useState, useEffect, useCallback } from 'react';
import { fetchNews } from '../services/newsService';

export function useNewsData() {
  const [articles, setArticles]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [isStale, setIsStale]       = useState(false);
  const [search, setSearch]         = useState('');
  const [sortBy, setSortBy]         = useState('date'); // 'date' | 'source'

  const load = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchNews(force);
      setArticles(result.articles);
      setIsStale(result.stale);
    } catch (err) {
      setError(err.message || 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(false);
  }, [load]);

  const refresh = useCallback(() => load(true), [load]);

  // Filter and sort
  const filtered = articles
    .filter((a) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        a.title?.toLowerCase().includes(q) ||
        a.description?.toLowerCase().includes(q) ||
        a.source?.name?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'source') {
        return (a.source?.name || '').localeCompare(b.source?.name || '');
      }
      // Default: sort by date descending
      return new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0);
    });

  return {
    articles,
    filtered,
    loading,
    error,
    isStale,
    search,
    setSearch,
    sortBy,
    setSortBy,
    refresh,
  };
}
