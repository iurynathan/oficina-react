import { useState, useCallback } from 'react';
import { Header } from './components/Header/Header';
import { ProjectForm } from './components/ProjectForm/ProjectForm';
import { Filters } from './components/Filters/Filters';
import { Board } from './components/Board/Board';
import { useProjects } from './contexts/ProjectsContext';
import { useFilteredProjects, type FilterOptions } from './hooks/useFilteredProjects';

/**
 * App.tsx Final - Orquestrador de alto nível
 * Conecta filtros, projetos e board
 * Limpo e focado em composição de componentes
 */
function App() {
  // Pega todos os projetos do Context
  const { projects } = useProjects();

  // Estado local para os filtros
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    priority: 'all',
    sortBy: 'recent',
  });

  // useCallback para evitar re-renders desnecessários do Filters
  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  // Aplica os filtros usando o Custom Hook
  const filteredProjects = useFilteredProjects(projects, filters);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header com estatísticas e dark mode */}
      <Header />

      {/* Formulário para adicionar projetos */}
      <ProjectForm />

      {/* Filtros de busca, prioridade e ordenação */}
      <Filters onFilterChange={handleFilterChange} />

      {/* Board Kanban com projetos filtrados */}
      <Board projects={filteredProjects} />

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
        <p>
          🚀 Desenvolvido com usando React +
          TypeScript + Tailwind CSS
        </p>
        <p className="mt-1">Oficina React - Sistema de Gestão de Projetos</p>
      </footer>
    </div>
  );
}

export default App;
