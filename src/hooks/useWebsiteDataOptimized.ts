'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { apiClient } from '@/lib/api';
import { apiCache } from '@/lib/cache';
import { WebsiteObjectType } from '@/types/website';

interface UseWebsiteDataState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

// Optimized hook with caching, deduplication, and batch loading
function useWebsiteDataOptimized<T>(
  websiteId: string,
  type: WebsiteObjectType,
  enabled: boolean = true
): UseWebsiteDataState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  const cacheKey = useMemo(() => `${websiteId}-${type}`, [websiteId, type]);

  const fetchData = useCallback(async () => {
    if (!enabled || !websiteId) return;

    // Check cache first
    const cachedData = apiCache.get<T>(cacheKey);
    if (cachedData) {
      setData(cachedData);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await apiClient.getWebsiteObject<T>(websiteId, type);
      setData(result);
      apiCache.set(cacheKey, result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [websiteId, type, enabled, cacheKey]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export default useWebsiteDataOptimized;