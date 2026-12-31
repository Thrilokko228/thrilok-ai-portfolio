export interface NavItem {
  id: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  roleIsPlaceholder: boolean;
  company: string;
  companyIsPlaceholder: boolean;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: 'blue' | 'violet' | 'cyan';
  items: {
    name: string;
    note?: string;
  }[];
}

export interface DiagramStep {
  id: string;
  label: string;
  sublabel: string;
  accent?: 'blue' | 'violet' | 'cyan';
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  category: string;
  technologies: string[];
  shortDescription: string;
  highlights: string[];
  reportedOutcomes?: {
    value: string;
    label: string;
  }[];
  diagramType: 'rag' | 'agentic' | 'multi-agent';
  diagramSteps: DiagramStep[];
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    implementationWorkflow: string[];
    challenges: string[];
    security: string[];
    evaluation: string[];
    outcomesNote: string;
  };
}

export interface ArchitecturePillar {
  id: string;
  label: string;
  title: string;
  summary: string;
  accent: 'blue' | 'violet' | 'cyan';
  layers: {
    title: string;
    detail: string;
  }[];
  principles: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  isPlaceholder: boolean;
}

export interface SocialProfile {
  id: 'github' | 'huggingface' | 'linkedin';
  name: string;
  handle: string;
  url: string;
  description: string;
  cta: string;
}
