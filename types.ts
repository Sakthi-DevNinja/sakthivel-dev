
export interface SystemWork {
  id: string;
  name: string;
  objective?: string;
  overview?: string;
  link?: string;
  role?: string;
  contribution?: string;
  impact?: string;
  features?: string[];
  technologies?: string[];
  note?: string;
  tags?: string[];
}

export interface Product {
  id: string;
  name: string;
  logo?: string;
  tagline: string;
  description: string;
  problemStatement: string;
  solutionStatement?: string;
  impactStatement?: string;
  features: string[];
  developerContribution: string;
  techStack: string[];
  status: 'Live' | 'In Production' | 'Internal Tool' | 'MVP / In Progress' | 'Launching Soon' | 'Under Wraps';
  /** Why the project exists, in a few sentences */
  purpose?: string;
  /** What I delivered, as a list */
  scope?: string[];
  /** Text for the live/demo button, e.g. "View demo" */
  liveLabel?: string;
  /** Built with help from AI coding tools; shown as a label */
  aiAssisted?: boolean;
  /** A teaser tile only: no case study page, no links, details hidden until launch */
  teaser?: boolean;
  organization: string;
  liveLink?: string;
  githubLink?: string;
  isConfidential: boolean;
  gallery?: string[];
}

export interface ExperienceRole {
  title: string;
  duration: string;
  description?: string;
  highlights?: string[];
  details?: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  department: string;
  roles: ExperienceRole[];
}

export interface CapabilityGroup {
  title: string;
  skills: string[];
}
