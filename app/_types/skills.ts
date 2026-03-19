import { ReactNode } from 'react';

export interface Skill {
  name: string;
  icon: ReactNode; // Supports both react-icons and custom SVGs
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}