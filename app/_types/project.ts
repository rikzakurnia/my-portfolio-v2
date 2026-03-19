// src/types/project.ts

export interface ProjectCardProps {
  project: Project;
}
// src/types/project.ts
export interface Project {
  id: string | number;
  title: string;
  description: string;
  image?: string;
  highlights: string[];
  technologies: string[];
  demoLink?: string;
  repoLink?: string;
  isFlagship?: boolean; // New field
  category: 'highlighted' | 'other'; // New field
}