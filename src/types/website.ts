export interface WebsiteEmail {
  id: number;
  website_id: string;
  email_address: string;
  type: 'primary' | 'secondary' | 'support';
  created_at: string;
}

export interface WebsiteAddress {
  id: number;
  website_id: string;
  street_1: string;
  street_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  created_at: string;
}

export interface WebsiteCallToAction {
  id: number;
  website_id: string;
  headline: string;
  button_text: string;
  button_link: string;
  created_at: string;
}

export interface WebsiteEvent {
  id: number;
  website_id: string;
  title: string;
  description: string;
  datetime: string;
  duration: number;
  registration_link: string;
  created_at: string;
}

export interface WebsiteFaq {
  id: number;
  website_id: string;
  question: string;
  answer: string;
  created_at: string;
}

export interface WebsiteFeature {
  id: number;
  website_id: string;
  title: string;
  description: string;
  icon: string;
  created_at: string;
}

export interface WebsiteGallery {
  id: number;
  website_id: string;
  url: string;
  caption: string;
  created_at: string;
}

export interface WebsiteNews {
  id: number;
  website_id: string;
  title: string;
  content: string;
  summary: string;
  datetime: string;
  created_at: string;
}

export interface WebsitePartner {
  id: number;
  website_id: string;
  title: string;
  url: string;
  logo: string;
  created_at: string;
}

export interface WebsiteProject {
  id: number;
  website_id: string;
  title: string;
  description: string;
  image: string;
  created_at: string;
}

export interface WebsiteReview {
  id: number;
  website_id: string;
  author: string;
  text: string;
  photo: string;
  created_at: string;
}

export interface WebsiteService {
  id: number;
  website_id: string;
  title: string;
  description: string;
  image: string;
  created_at: string;
}

export interface WebsiteSocialMedia {
  id: number;
  website_id: string;
  social_media: string;
  username: string;
  created_at: string;
}

export interface WebsiteTarget {
  id: number;
  website_id: string;
  age_range: string;
  professions: string;
  interests: string;
  challenges: string;
  created_at: string;
}

export interface WebsiteTeamMember {
  id: number;
  website_id: string;
  name: string;
  role: string;
  bio: string;
  photo_url: string;
  created_at: string;
}

export interface WebsitePhone {
  id: number;
  website_id: string;
  phone_number: string;
  type: 'primary' | 'secondary' | 'fax' | 'mobile';
  created_at: string;
}

export interface Website {
  id: string;
  user_id: string;
  subscription_plan: string;
  title: string;
  description: string;
  objectives: string[];
  voice_tone: string;
  brand_values: string;
  brand_story: string;
  features_selected: string[];
  tld: string;
  has_logo: boolean;
  domain_name: string;
  seo_tags: string;
  desactivated_at: string | null;
  creation_year: string;
  legal_status: string;
  business_sector: string;
  location: string;
  coverage_zone: string;
  logo_url: string;
  domain_type: string;
  unlocked_at: string;
  created_at: string;
  updated_at: string;
}

export interface WebsiteDesign {
  id: number;
  website_id: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  font: string;
  voice_tone: string;
  primary_color_contrast: string;
  secondary_color_contrast: string;
  accent_color_contrast: string;
  created_at: string;
}

export type WebsiteObjectType = 
  | 'emails'
  | 'addresses'
  | 'calls_to_action'
  | 'events'
  | 'faqs'
  | 'features'
  | 'gallery'
  | 'news'
  | 'partners'
  | 'projects'
  | 'reviews'
  | 'services'
  | 'social_medias'
  | 'targets'
  | 'team_members'
  | 'phones'
  | 'logo'
  | 'general'
  | 'website'
  | 'design';

export interface ApiError {
  error: string;
}