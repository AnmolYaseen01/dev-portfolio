
export interface Certification {
  id: string;
  title: string;
  institution: string;
  date: string;
  skills: string[];
  link?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  githubLink?: string;
  demoLink?: string;
  imageUrl?: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  tags: string[];
  summary: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  status: 'new' | 'read' | 'archived';
}

export interface AdminSettings {
  password: string;
  authorizedEmails: string[];
}

export type CMSView = 'projects' | 'certifications' | 'articles' | 'inquiries' | 'settings';
