import { useMemo } from 'react';
import type { Project } from '../types';

export interface FilterOptions {
  search: string;
  priority?: Project['priority'] | 'all';
  sortBy: 'recent' | 'oldest' | 'priority' | 'title';
}

/**
 * Hook que centraliza toda a lógica de filtro e ordenação de projetos
 * Usa useMemo para performance - só recalcula quando projects ou filters mudarem
 *
 * @param projects - Array de projetos
 * @param filters - Opções de filtro
 * @returns Array de projetos filtrados e ordenados
 */
export function useFilteredProjects(
  projects: Project[],
  filters: FilterOptions
): Project[] {
  return useMemo(() => {
    let filtered = [...projects];

    // 1. Filtro por busca de texto (título e descrição)
    if (filters.search && filters.search.trim()) {
      const searchLower = filters.search.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // 2. Filtro por prioridade
    if (filters.priority && filters.priority !== 'all') {
      filtered = filtered.filter((p) => p.priority === filters.priority);
    }

    // 3. Ordenação
    switch (filters.sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;

      case 'oldest':
        filtered.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        break;

      case 'priority': {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        filtered.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        break;
      }

      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    return filtered;
  }, [projects, filters]);
}
