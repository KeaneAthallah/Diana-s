// types/bkkbn.ts

// Template related types
export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  thumbnailUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum TemplateCategory {
  KELUARGA_BERENCANA = "keluarga_berencana",
  KEPENDUDUKAN = "kependudukan",
  KAMPUNG_KB = "kampung_kb",
  PEMBERDAYAAN = "pemberdayaan",
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  icon?: React.ReactNode;
  isExternal?: boolean;
}

// Component props
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends ComponentProps {
  variant?: "primary" | "secondary" | "accent" | "outline";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
}

// Footer types
export interface FooterLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SocialMedia {
  name: string;
  href: string;
  icon: React.ReactNode;
}

// Contact information types
export interface ContactInfo {
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  hotline: string;
  email: string;
  workingHours: {
    weekdays: string;
    hotline: string;
  };
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface NewsletterSubscription {
  email: string;
  preferences?: string[];
}

// Content types
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  publishedAt: Date;
  category: string;
  tags: string[];
  featuredImage?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: "info" | "warning" | "success" | "error";
  publishedAt: Date;
  expiresAt?: Date;
  isActive: boolean;
}

// Program types
export interface Program {
  id: string;
  name: string;
  description: string;
  category: ProgramCategory;
  status: ProgramStatus;
  startDate: Date;
  endDate?: Date;
  targetAudience: string[];
  objectives: string[];
  benefits: string[];
}

export enum ProgramCategory {
  KB = "keluarga_berencana",
  POPULATION = "kependudukan",
  KAMPUNG_KB = "kampung_kb",
  EMPOWERMENT = "pemberdayaan_keluarga",
}

export enum ProgramStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  UPCOMING = "upcoming",
  COMPLETED = "completed",
}

// Statistical data types
export interface PopulationData {
  year: number;
  totalPopulation: number;
  malePopulation: number;
  femalePopulation: number;
  growthRate: number;
  densityPerKm2: number;
  urbanPopulation: number;
  ruralPopulation: number;
}

export interface KBData {
  year: number;
  activeParticipants: number;
  newParticipants: number;
  contraceptivePrevalenceRate: number;
  methodMix: {
    method: string;
    percentage: number;
  }[];
}

// User types (if authentication is implemented)
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  lastLoginAt?: Date;
}

export enum UserRole {
  ADMIN = "admin",
  EDITOR = "editor",
  USER = "user",
  GUEST = "guest",
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Color theme types
export interface BKKBNColors {
  primary: string;
  secondary: string;
  accent: string;
  hover: string;
  light: string;
  dark: string;
}

// Configuration types
export interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  organizationName: string;
  contact: ContactInfo;
  socialMedia: SocialMedia[];
  features: {
    newsletter: boolean;
    search: boolean;
    darkMode: boolean;
    multiLanguage: boolean;
  };
}
