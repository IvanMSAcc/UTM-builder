export interface UTMEntry {
  id?: string;
  date: string;
  url: string;
  source: string;
  medium: string;
  campaign: string;
  term?: string;
  content?: string;
  full_url: string;
}

export interface DatabaseConfig {
  sources: string[];
  mediums: string[];
}

export const DEFAULT_DB: DatabaseConfig = {
  sources: ['google', 'facebook', 'linkedin', 'newsletter', 'instagram', 'twitter', 'tiktok'],
  mediums: ['cpc', 'organic', 'email', 'social', 'referral', 'display', 'affiliate'],
};