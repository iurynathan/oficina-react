import { memo, useMemo } from 'react';
import type { Project } from '../../types';
import { BoardColumn } from '../BoardColumn/BoardColumn';

interface BoardProps {
  projects: Project[];
}

/**
 * Board Principal - Grid Responsivo com 3 colunas
 * Usa useMemo para derivar os projetos por status
 */
export const Board = memo(function Board({ projects }: BoardProps) {
  // Configuração das colunas (DRY - Don't Repeat Yourself)
  const columns = [
    { status: 'todo' as const, title: 'A Fazer' },
    { status: 'in-progress' as const, title: 'Em Progresso' },
    { status: 'done' as const, title: 'Concluído' },
  ];

  // Valor derivado: Projetos agrupados por status
  // useMemo garante que só recalcula quando 'projects' mudar
  const projectsByStatus = useMemo(() => {
    return {
      todo: projects.filter((p) => p.status === 'todo'),
      'in-progress': projects.filter((p) => p.status === 'in-progress'),
      done: projects.filter((p) => p.status === 'done'),
    };
  }, [projects]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Grid Responsivo: 1 coluna no mobile, 3 no desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => (
          <BoardColumn
            key={column.status}
            title={column.title}
            status={column.status}
            projects={projectsByStatus[column.status]}
          />
        ))}
      </div>
    </div>
  );
});
