import { memo } from 'react';
import type { Project } from '../../types';
import { ProjectCard } from '../ProjectCard/ProjectCard';

interface BoardColumnProps {
  title: string;
  status: Project['status'];
  projects: Project[];
}

/**
 * Coluna do Kanban Board
 * Otimizado com React.memo - só re-renderiza se os projetos mudarem
 */
export const BoardColumn = memo(function BoardColumn({
  title,
  status,
  projects,
}: BoardColumnProps) {
  // Cores por status
  const statusConfig = {
    todo: {
      bg: 'bg-gray-100 dark:bg-gray-800',
      headerBg: 'bg-gray-200 dark:bg-gray-700',
      icon: '📋',
    },
    'in-progress': {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      headerBg: 'bg-blue-100 dark:bg-blue-900/40',
      icon: '⚡',
    },
    done: {
      bg: 'bg-green-50 dark:bg-green-900/20',
      headerBg: 'bg-green-100 dark:bg-green-900/40',
      icon: '✅',
    },
  };

  const config = statusConfig[status];

  return (
    <div className={`${config.bg} rounded-xl p-4 min-h-[500px] flex flex-col`}>
      {/* Header da Coluna */}
      <div
        className={`${config.headerBg} rounded-lg p-3 mb-4 flex items-center justify-between`}
      >
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2">
          <span>{config.icon}</span>
          <span>{title}</span>
        </h2>
        <span
          className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-sm font-semibold
                     text-gray-700 dark:text-gray-200 shadow-sm"
        >
          {projects.length}
        </span>
      </div>

      {/* Lista de Projetos */}
      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-3">
        {projects.length === 0 ? (
          <div className="text-center py-8 text-gray-400 dark:text-gray-500">
            <p className="text-3xl mb-2">📭</p>
            <p className="text-sm">Nenhum projeto aqui</p>
          </div>
        ) : (
          projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        )}
      </div>
    </div>
  );
});
