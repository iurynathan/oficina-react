import { memo, useState, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import type { Project } from '../../types';
import type { FilterOptions } from '../../hooks/useFilteredProjects';
import { priorityConfig } from '../../constants/priority';

interface FiltersProps {
  onFilterChange: (filters: FilterOptions) => void;
}

/**
 * Componente de Filtros com busca (debounce), prioridade e ordenação
 * Otimizado com React.memo e useDebounce
 */
export const Filters = memo(function Filters({ onFilterChange }: FiltersProps) {
  // Estado IMEDIATO (controla os inputs)
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState<Project['priority'] | 'all'>('all');
  const [sortBy, setSortBy] = useState<FilterOptions['sortBy']>('recent');

  // Estado DEBOUNCED (usado para filtrar - evita filtrar a cada tecla)
  const debouncedSearch = useDebounce(search, 300);

  // Notificar componente Pai quando os filtros mudarem
  useEffect(() => {
    onFilterChange({
      search: debouncedSearch,
      priority,
      sortBy,
    });
  }, [debouncedSearch, priority, sortBy, onFilterChange]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🔍</span>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Filtros
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Busca */}
          <div>
            <label
              htmlFor="search"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Buscar
            </label>
            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Título ou descrição..."
              className="input-field"
            />
            {search && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                🔄 Buscando...
              </p>
            )}
          </div>

          {/* Filtro por Prioridade */}
          <div>
            <label
              htmlFor="priority"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Prioridade
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as Project['priority'] | 'all')
              }
              className="input-field cursor-pointer"
            >
              <option value="all">🔘 Todas</option>
              <option value="high">🔴 {priorityConfig.high.label}</option>
              <option value="medium">🟡 {priorityConfig.medium.label}</option>
              <option value="low">🟢 {priorityConfig.low.label}</option>
            </select>
          </div>

          {/* Ordenação */}
          <div>
            <label
              htmlFor="sortBy"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Ordenar por
            </label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as FilterOptions['sortBy'])}
              className="input-field cursor-pointer"
            >
              <option value="recent">📅 Mais Recentes</option>
              <option value="oldest">📆 Mais Antigos</option>
              <option value="priority">🎯 Prioridade</option>
              <option value="title">🔤 Título (A-Z)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
});
