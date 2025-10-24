import { type ReactNode, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Project } from '../types';
import { ProjectsContext } from '../contexts/ProjectsContext';

const STORAGE_KEY = 'kanban-projects';

export function ProjectsProvider({ children }: { children: ReactNode }) {
  // Usar o hook customizado useLocalStorage
  const [rawProjects, setProjects] = useLocalStorage<Project[]>(STORAGE_KEY, []);

  // Converter datas de string para Date (necessário após JSON.parse)
  const projects = useMemo(
    () =>
      rawProjects.map((p) => ({
        ...p,
        createdAt: p.createdAt instanceof Date ? p.createdAt : new Date(p.createdAt),
      })),
    [rawProjects]
  );

  const addProject = (data: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };

    setProjects((prev) => [...prev, newProject]);
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProjectStatus = (id: string, status: Project['status']) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const value = {
    projects,
    addProject,
    deleteProject,
    updateProjectStatus,
  };

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
}