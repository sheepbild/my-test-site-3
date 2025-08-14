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
  WebsiteObjectType,
  ApiError
} from '@/types/website';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || '';
  }

  private async makeRequest<T>(url: string): Promise<T> {
    const response = await fetch(url);
    
    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new Error(error.error || 'Request failed');
    }
    
    return response.json();
  }

  async getWebsiteEmails(websiteId: string): Promise<WebsiteEmail[]> {
    return this.makeRequest<WebsiteEmail[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/emails`);
  }

  async getWebsiteAddresses(websiteId: string): Promise<WebsiteAddress[]> {
    return this.makeRequest<WebsiteAddress[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/addresses`);
  }

  async getWebsiteCallsToAction(websiteId: string): Promise<WebsiteCallToAction[]> {
    return this.makeRequest<WebsiteCallToAction[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/calls_to_action`);
  }

  async getWebsiteEvents(websiteId: string): Promise<WebsiteEvent[]> {
    return this.makeRequest<WebsiteEvent[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/events`);
  }

  async getWebsiteFaqs(websiteId: string): Promise<WebsiteFaq[]> {
    return this.makeRequest<WebsiteFaq[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/faqs`);
  }

  async getWebsiteFeatures(websiteId: string): Promise<WebsiteFeature[]> {
    return this.makeRequest<WebsiteFeature[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/features`);
  }

  async getWebsiteGallery(websiteId: string): Promise<WebsiteGallery[]> {
    return this.makeRequest<WebsiteGallery[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/gallery`);
  }

  async getWebsiteNews(websiteId: string): Promise<WebsiteNews[]> {
    return this.makeRequest<WebsiteNews[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/news`);
  }

  async getWebsitePartners(websiteId: string): Promise<WebsitePartner[]> {
    return this.makeRequest<WebsitePartner[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/partners`);
  }

  async getWebsiteProjects(websiteId: string): Promise<WebsiteProject[]> {
    return this.makeRequest<WebsiteProject[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/projects`);
  }

  async getWebsiteReviews(websiteId: string): Promise<WebsiteReview[]> {
    return this.makeRequest<WebsiteReview[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/reviews`);
  }

  async getWebsiteServices(websiteId: string): Promise<WebsiteService[]> {
    return this.makeRequest<WebsiteService[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/services`);
  }

  async getWebsiteSocialMedias(websiteId: string): Promise<WebsiteSocialMedia[]> {
    return this.makeRequest<WebsiteSocialMedia[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/social_medias`);
  }

  async getWebsiteTargets(websiteId: string): Promise<WebsiteTarget[]> {
    return this.makeRequest<WebsiteTarget[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/targets`);
  }

  async getWebsiteTeamMembers(websiteId: string): Promise<WebsiteTeamMember[]> {
    return this.makeRequest<WebsiteTeamMember[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/team_members`);
  }

  async getWebsitePhones(websiteId: string): Promise<WebsitePhone[]> {
    return this.makeRequest<WebsitePhone[]>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/phones`);
  }

  async getWebsite(websiteId: string): Promise<Website> {
    return this.makeRequest<Website>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/general`);
  }

  async getWebsiteGeneral(websiteId: string): Promise<Website> {
    return this.getWebsite(websiteId);
  }

  async getWebsiteDesign(websiteId: string): Promise<WebsiteDesign> {
    return this.makeRequest<WebsiteDesign>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/design`);
  }

  getWebsiteLogoUrl(websiteId: string): string {
    return `${this.baseUrl}/api/websites/${websiteId}/get_objects/logo`;
  }

  async getWebsiteObject<T>(websiteId: string, type: WebsiteObjectType): Promise<T> {
    return this.makeRequest<T>(`${this.baseUrl}/api/websites/${websiteId}/get_objects/${type}`);
  }
}

export const apiClient = new ApiClient();
export default ApiClient;