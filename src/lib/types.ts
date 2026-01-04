export interface Project {
  title: string;
  platform: string;
  description: string;
  link: string;
  image?: string;
  tags: string[];
}

export interface ContactInfo {
  method: string;
  src: string;
  icon: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface PortfolioProject {
  link: string | undefined;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface PortfolioData {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  pageTitle: string;
  logoText: string;
  logoSrc: string;
  metaImage: string;
  profile: string;
  projects: Project[];
  about: AboutInfo;
  contact_us: ContactInfo[];
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AboutInfo {
  subtitle?: string;
  bioTitle?: string;
  bio: string;
  skills: Skill[];
  cvSrc?: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Position {
  x: number;
  y: number;
}

export interface MailServiceConfig {
  host: string;
  port: number;
  secure?: boolean;
  tls?: {
    rejectUnauthorized?: boolean;
    minVersion?: string;
    servername?: string;
  };
  auth: {
    user: string;
    pass: string;
  }
}