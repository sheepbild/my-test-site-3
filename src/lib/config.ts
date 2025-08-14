// Auto-detect website ID and environment configuration
import path from 'path';

export function getWebsiteId(): string {
  // Try environment variable first
  if (process.env.WEBSITE_ID) {
    return process.env.WEBSITE_ID;
  }

  // In development, try to get from folder structure
  if (typeof window === 'undefined') {
    const cwd = process.cwd();
    const folderName = path.basename(cwd);
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    
    if (uuidRegex.test(folderName)) {
      return folderName;
    }
  }

  // Fallback - should be set during build
  return process.env.NEXT_PUBLIC_WEBSITE_ID || '';
}

export const config = {
  websiteId: getWebsiteId(),
  apiBaseUrl: process.env.API_BASE_URL || 'https://eclair.gg/api',
  apiToken: process.env.API_TOKEN || 'c4f7b8a9-3e29-4f52-a1d5-8d9e91a672c1',
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const;