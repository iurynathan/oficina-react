import { memo } from 'react';
import type { Project } from '../../types';
import { useProjects } from '../../contexts/ProjectsContext';
import { priorityConfig } from '../../constants/priority';

interface ProjectCardProps {
  project: Project;
}

/**
 * Card de projeto - otimizado com React.memo
 * Não precisa mais de onDelete e onStatusChange como props (usa Context)
 */
export const ProjectCard = memo(function ProjectCard({ project }: ProjectCardProps) {
  const { deleteProject, updateProjectStatus } = useProjects();

  const config = priorityConfig[project.priority];

  // Formatação da data
  const date = new Date(project.createdAt);
  const formattedDate = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });

  return (
    <div
      className={`
        relative card p-4 mb-3
        border-l-4 ${config.border}
        hover:shadow-md transition-shadow duration-200
        animate-fade-in
      `}
    >
      {/* Badge de Prioridade */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`
            px-2 py-1 rounded-full text-xs font-semibold
            ${config.bg} ${config.color}
          `}
        >
          {config.label}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formattedDate}
        </span>
      </div>

      {/* Título */}
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">
        {project.title}
      </h3>

      {/* Descrição */}
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
        {project.description}
      </p>

      {/* Ações */}
      <div className="flex items-center gap-2">
        {/* Select de Status */}
        <select
          value={project.status}
          onChange={(e) =>
            updateProjectStatus(project.id, e.target.value as Project['status'])
          }
          className="flex-1 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     cursor-pointer transition-all"
        >
          <option value="todo">📋 To Do</option>
          <option value="in-progress">⚡ Em Progresso</option>
          <option value="done">✅ Concluído</option>
        </select>

        {/* Botão Deletar */}
        <button
          onClick={() => {
            if (window.confirm('Tem certeza que deseja excluir este projeto?')) {
              deleteProject(project.id);
            }
          }}
          className="btn-danger flex-shrink-0"
          title="Excluir projeto"
        >
          🗑️
        </button>
      </div>
    </div>
  );
});
