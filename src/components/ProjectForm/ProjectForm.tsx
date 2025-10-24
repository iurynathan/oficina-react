import { memo, useState } from 'react';
import { useProjects } from '../../contexts/ProjectsContext';
import type { Project } from '../../types';

/**
 * Formulário Controlado para adicionar novos projetos
 * Otimizado com React.memo
 */
export const ProjectForm = memo(function ProjectForm() {
  const { addProject } = useProjects();

  // Estado local para o formulário (Componente Controlado)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo' as Project['status'],
    priority: 'medium' as Project['priority'],
  });

  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Por favor, insira um título para o projeto');
      return;
    }

    // Adicionar projeto usando o Context
    addProject(formData);

    // Resetar formulário
    setFormData({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
    });

    // Fechar formulário
    setIsOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Botão para abrir/fechar formulário */}
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
        >
          <span className="text-xl">➕</span>
          <span>Novo Projeto</span>
        </button>
      ) : (
        <div className="card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              📝 Novo Projeto
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200
                         text-2xl transition-colors"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Título */}
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Título *
              </label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="Ex: Implementar autenticação"
                className="input-field"
                autoFocus
              />
            </div>

            {/* Descrição */}
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Descrição
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Descreva os detalhes do projeto..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            {/* Status e Prioridade (Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Status */}
              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Status
                </label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      status: e.target.value as Project['status'],
                    }))
                  }
                  className="input-field cursor-pointer"
                >
                  <option value="todo">📋 A Fazer</option>
                  <option value="in-progress">⚡ Em Progresso</option>
                  <option value="done">✅ Concluído</option>
                </select>
              </div>

              {/* Prioridade */}
              <div>
                <label
                  htmlFor="priority"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Prioridade
                </label>
                <select
                  id="priority"
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      priority: e.target.value as Project['priority'],
                    }))
                  }
                  className="input-field cursor-pointer"
                >
                  <option value="low">🟢 Baixa</option>
                  <option value="medium">🟡 Média</option>
                  <option value="high">🔴 Alta</option>
                </select>
              </div>
            </div>

            {/* Botões */}
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">
                ✅ Criar Projeto
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn-secondary"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
});
