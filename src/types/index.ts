export type ProjectCategory = 'all' | 'data' | 'swe';

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  cgpa?: string;
}

export interface PersonalInfo {
  brand: string;
  name: string;
  handle: string;
  title: string;
  subTitle: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  education: Education[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'data' | 'swe';
  technologies: string[];
  description: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  platform?: string;
  period: string;
  highlights: string[];
}

export interface ResumeFile {
  track: 'data' | 'python-ai';
  title: string;
  filename: string;
  downloadUrl: string;
  summary: string;
}
