export interface Project {
  id: string;
  title: string;
  category: string;
  status: 'active' | 'in-progress' | 'completed' | 'ongoing';
  description: string;
  stack: string[];
  links: {
    github?: string;
    live?: string;
  };
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  location: string;
  period: string;
  description: string;
  tags: string[];
  isFounder?: boolean;
}

export interface Certification {
  issuer: string;
  name: string;
  year: string;
  url?: string;
}

export interface ResearchInterest {
  topic: string;
  description: string;
}

export interface ResearchPaper {
  title: string;
  authors: string;
  venue: string;
  reason: string;
  url?: string;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
  payload?: {
    action?: string;
    ref_type?: string;
  };
}

export interface NavLink {
  label: string;
  href: string;
}
