export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  status: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  title: string;
  organization: string;
  description: string;
  status: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
