import { memo, useMemo } from 'react';
import { useProjects } from '../../contexts/ProjectsContext';
import { useTheme } from '../../contexts/ThemeContext';

/**
 * Header com título, estatísticas e botão de dark mode
 * Otimizado com React.memo e useMemo para estatísticas
 */
export const Header = memo(function Header() {
  const { projects } = useProjects();
  const { theme, toggleTheme } = useTheme();

  // Estatísticas calculadas (valores derivados)
  const stats = useMemo(() => {
    const total = projects.length;
    const todo = projects.filter((p) => p.status === 'todo').length;
    const inProgress = projects.filter((p) => p.status === 'in-progress').length;
    const done = projects.filter((p) => p.status === 'done').length;
    const percentDone = total > 0 ? Math.round((done / total) * 100) : 0;

    return { total, todo, inProgress, done, percentDone };
  }, [projects]);

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo e Título */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-3xl sm:text-4xl">📊</span>
              <span>Kanban Board</span>
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Sistema de Gestão de Projetos
            </p>
          </div>

          {/* Botão Dark Mode */}
          <button
            onClick={toggleTheme}
            className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700
                       hover:bg-gray-200 dark:hover:bg-gray-600
                       transition-all duration-200 text-2xl"
            title={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        {/* Estatísticas */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {/* Total */}
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
              Total
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {stats.total}
            </p>
          </div>

          {/* A Fazer */}
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
              📋 A Fazer
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {stats.todo}
            </p>
          </div>

          {/* Em Progresso */}
          <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-3">
            <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">
              ⚡ Em Progresso
            </p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-300 mt-1">
              {stats.inProgress}
            </p>
          </div>

          {/* Concluído */}
          <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-3">
            <p className="text-xs text-green-700 dark:text-green-400 font-medium">
              ✅ Concluído
            </p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-300 mt-1">
              {stats.done}
            </p>
          </div>

          {/* Progresso % */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-lg p-3">
            <p className="text-xs text-purple-700 dark:text-purple-400 font-medium">
              🎯 Progresso
            </p>
            <p className="text-2xl font-bold text-purple-900 dark:text-purple-300 mt-1">
              {stats.percentDone}%
            </p>
          </div>
        </div>
      </div>
    </header>
  );
});
