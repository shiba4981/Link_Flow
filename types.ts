
export enum ThemeType {
  MINIMAL = 'minimal',
  GRADIENT = 'gradient',
  GLASS = 'glass',
  DARK = 'dark',
  VIBRANT = 'vibrant',
  NEON = 'neon',
  CYBER = 'cyber',
  AURORA = 'aurora',
  CUSTOM = 'custom'
}

export type LinkCategory = 
  | 'social' 
  | 'professional' 
  | 'payment' 
  | 'contact' 
  | 'content' 
  | 'smart' 
  | 'files'
  | 'custom';

export interface LinkConfig {
  amount?: number;
  currency?: string;
  expiresAt?: string;
  requiresPassword?: boolean;
  password?: string;
  isCTA?: boolean;
  ctaText?: string;
  isExpiring?: boolean;
  geoTarget?: string; 
  fileType?: string;
}

export interface UniversalLink {
  id: string;
  category: LinkCategory;
  platform: string;
  title: string;
  url: string;
  isVisible: boolean;
  clicks: number;
  config?: LinkConfig;
}

export interface CustomThemeConfig {
  bg: string;
  text: string;
  card: string;
  button: string;
  accent: string;
  radius: string;
  fontFamily: string;
  overlay?: string;
}

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  profilePic: string;
  links: UniversalLink[];
  theme: ThemeType;
  customTheme?: CustomThemeConfig;
  views: number;
  isSuspended?: boolean;
}

export interface AnalyticsData {
  date: string;
  views: number;
  clicks: number;
}
