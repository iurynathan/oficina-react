import { createContext, useContext } from 'react';
import type { Project } from '../types';

export interface ProjectsContextData {
  projects: Project[];
  addProject: (data: Omit<Project, 'id' | 'createdAt'>) => void;
  deleteProject: (id: string) => void;
  updateProjectStatus: (id: string, status: Project['status']) => void;
}

export const ProjectsContext = createContext<ProjectsContextData | undefined>(undefined);

/**
 * Custom hook para consumir o ProjectsContext
 * Inclui validação para garantir que está dentro do Provider
 */
export function useProjects() {
  const context = useContext(ProjectsContext);

  if (!context) {
    throw new Error('useProjects must be used within ProjectsProvider');
  }

  return context;
}
