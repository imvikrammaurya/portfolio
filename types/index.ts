// types/index.ts
export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  stack: string[];
  category: 'Full Stack' | 'Frontend' | 'AI' | 'In Progress';
  status: 'live' | 'in-progress';
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  gradient: string;
}

export interface Skill {
  category: string;
  icon: string;
  color: 'cyan' | 'violet' | 'green' | 'orange' | 'ai' | 'muted';
  tags: string[];
  badge?: string;
}

export interface TimelineEvent {
  step: string;
  date: string;
  title: string;
  description: string;
  iconName: string;
}
