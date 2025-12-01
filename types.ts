export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  link?: string;
  github?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  description: string[];
  tech: string[];
}

export interface SkillData {
  subject: string;
  A: number; // Proficiency level (0-100)
  fullMark: number;
}

export interface Achievement {
  id: number;
  title: string;
  event: string;
  rank: string;
  icon: 'trophy' | 'medal' | 'star';
}