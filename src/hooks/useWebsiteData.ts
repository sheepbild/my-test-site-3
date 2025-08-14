'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api';
import {
  WebsiteEmail,
  WebsiteAddress,
  WebsiteCallToAction,
  WebsiteEvent,
  WebsiteFaq,
  WebsiteFeature,
  WebsiteGallery,
  WebsiteNews,
  WebsitePartner,
  WebsiteProject,
  WebsiteReview,
  WebsiteService,
  WebsiteSocialMedia,
  WebsiteTarget,
  WebsiteTeamMember,
  WebsitePhone,
  Website,
  WebsiteDesign,
  WebsiteObjectType
} from '@/types/website';

interface UseWebsiteDataState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

function useWebsiteData<T>(
  websiteId: string,
  type: WebsiteObjectType,
  enabled: boolean = true
): UseWebsiteDataState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!enabled || !websiteId) return;

    setLoading(true);
    setError(null);

    try {
      const result = await apiClient.getWebsiteObject<T>(websiteId, type);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [websiteId, type, enabled]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export function useWebsiteEmails(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteEmail[]> {
  return useWebsiteData<WebsiteEmail[]>(websiteId, 'emails', enabled);
}

export function useWebsiteAddresses(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteAddress[]> {
  return useWebsiteData<WebsiteAddress[]>(websiteId, 'addresses', enabled);
}

export function useWebsiteCallsToAction(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteCallToAction[]> {
  return useWebsiteData<WebsiteCallToAction[]>(websiteId, 'calls_to_action', enabled);
}

export function useWebsiteEvents(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteEvent[]> {
  return useWebsiteData<WebsiteEvent[]>(websiteId, 'events', enabled);
}

export function useWebsiteFaqs(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteFaq[]> {
  return useWebsiteData<WebsiteFaq[]>(websiteId, 'faqs', enabled);
}

export function useWebsiteFeatures(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteFeature[]> {
  return useWebsiteData<WebsiteFeature[]>(websiteId, 'features', enabled);
}

export function useWebsiteGallery(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteGallery[]> {
  return useWebsiteData<WebsiteGallery[]>(websiteId, 'gallery', enabled);
}

export function useWebsiteNews(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteNews[]> {
  return useWebsiteData<WebsiteNews[]>(websiteId, 'news', enabled);
}

export function useWebsitePartners(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsitePartner[]> {
  return useWebsiteData<WebsitePartner[]>(websiteId, 'partners', enabled);
}

export function useWebsiteProjects(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteProject[]> {
  return useWebsiteData<WebsiteProject[]>(websiteId, 'projects', enabled);
}

export function useWebsiteReviews(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteReview[]> {
  return useWebsiteData<WebsiteReview[]>(websiteId, 'reviews', enabled);
}

export function useWebsiteServices(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteService[]> {
  return useWebsiteData<WebsiteService[]>(websiteId, 'services', enabled);
}

export function useWebsiteSocialMedias(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteSocialMedia[]> {
  return useWebsiteData<WebsiteSocialMedia[]>(websiteId, 'social_medias', enabled);
}

export function useWebsiteTargets(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteTarget[]> {
  return useWebsiteData<WebsiteTarget[]>(websiteId, 'targets', enabled);
}

export function useWebsiteTeamMembers(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteTeamMember[]> {
  return useWebsiteData<WebsiteTeamMember[]>(websiteId, 'team_members', enabled);
}

export function useWebsitePhones(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsitePhone[]> {
  return useWebsiteData<WebsitePhone[]>(websiteId, 'phones', enabled);
}

export function useWebsite(websiteId: string, enabled?: boolean): UseWebsiteDataState<Website> {
  return useWebsiteData<Website>(websiteId, 'general', enabled);
}

export function useWebsiteDesign(websiteId: string, enabled?: boolean): UseWebsiteDataState<WebsiteDesign> {
  return useWebsiteData<WebsiteDesign>(websiteId, 'design', enabled);
}

export default useWebsiteData;