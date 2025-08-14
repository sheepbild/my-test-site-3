'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import {
  useWebsite,
  useWebsiteDesign,
  useWebsiteEmails,
  useWebsiteAddresses,
  useWebsitePhones,
  useWebsiteSocialMedias,
  useWebsiteServices,
  useWebsiteFeatures,
  useWebsiteProjects,
  useWebsiteReviews,
  useWebsiteTeamMembers,
  useWebsitePartners,
  useWebsiteFaqs,
  useWebsiteNews,
  useWebsiteEvents,
  useWebsiteGallery,
  useWebsiteCallsToAction,
  useWebsiteTargets
} from '@/hooks/useWebsiteData';
import {
  Website,
  WebsiteDesign,
  WebsiteEmail,
  WebsiteAddress,
  WebsitePhone,
  WebsiteSocialMedia,
  WebsiteService,
  WebsiteFeature,
  WebsiteProject,
  WebsiteReview,
  WebsiteTeamMember,
  WebsitePartner,
  WebsiteFaq,
  WebsiteNews,
  WebsiteEvent,
  WebsiteGallery,
  WebsiteCallToAction,
  WebsiteTarget
} from '@/types/website';

interface WebsiteContextType {
  website: Website | null;
  design: WebsiteDesign | null;
  emails: WebsiteEmail[];
  addresses: WebsiteAddress[];
  phones: WebsitePhone[];
  socialMedias: WebsiteSocialMedia[];
  services: WebsiteService[];
  features: WebsiteFeature[];
  projects: WebsiteProject[];
  reviews: WebsiteReview[];
  teamMembers: WebsiteTeamMember[];
  partners: WebsitePartner[];
  faqs: WebsiteFaq[];
  news: WebsiteNews[];
  events: WebsiteEvent[];
  gallery: WebsiteGallery[];
  callsToAction: WebsiteCallToAction[];
  targets: WebsiteTarget[];
  loading: boolean;
  error: string | null;
}

const WebsiteContext = createContext<WebsiteContextType | undefined>(undefined);

interface WebsiteProviderProps {
  children: ReactNode;
  websiteId: string;
}

export function WebsiteProvider({ children, websiteId }: WebsiteProviderProps) {
  const { data: website, loading: websiteLoading, error: websiteError } = useWebsite(websiteId);
  const { data: design, loading: designLoading } = useWebsiteDesign(websiteId);
  const { data: emails = [] } = useWebsiteEmails(websiteId);
  const { data: addresses = [] } = useWebsiteAddresses(websiteId);
  const { data: phones = [] } = useWebsitePhones(websiteId);
  const { data: socialMedias = [] } = useWebsiteSocialMedias(websiteId);
  const { data: services = [] } = useWebsiteServices(websiteId);
  const { data: features = [] } = useWebsiteFeatures(websiteId);
  const { data: projects = [] } = useWebsiteProjects(websiteId);
  const { data: reviews = [] } = useWebsiteReviews(websiteId);
  const { data: teamMembers = [] } = useWebsiteTeamMembers(websiteId);
  const { data: partners = [] } = useWebsitePartners(websiteId);
  const { data: faqs = [] } = useWebsiteFaqs(websiteId);
  const { data: news = [] } = useWebsiteNews(websiteId);
  const { data: events = [] } = useWebsiteEvents(websiteId);
  const { data: gallery = [] } = useWebsiteGallery(websiteId);
  const { data: callsToAction = [] } = useWebsiteCallsToAction(websiteId);
  const { data: targets = [] } = useWebsiteTargets(websiteId);

  const loading = websiteLoading || designLoading;
  const error = websiteError;

  const value: WebsiteContextType = {
    website,
    design,
    emails,
    addresses,
    phones,
    socialMedias,
    services,
    features,
    projects,
    reviews,
    teamMembers,
    partners,
    faqs,
    news,
    events,
    gallery,
    callsToAction,
    targets,
    loading,
    error
  };

  return (
    <WebsiteContext.Provider value={value}>
      {children}
    </WebsiteContext.Provider>
  );
}

export function useWebsiteContext(): WebsiteContextType {
  const context = useContext(WebsiteContext);
  if (context === undefined) {
    throw new Error('useWebsiteContext must be used within a WebsiteProvider');
  }
  return context;
}

export { WebsiteContext };