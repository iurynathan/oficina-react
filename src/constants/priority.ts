/**
 * Configurações visuais para cada nível de prioridade
 * Reutilizável entre diferentes componentes
 */
export const priorityConfig = {
  low: {
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-100 dark:bg-green-900/30',
    border: 'border-green-500',
    label: 'Baixa',
  },
  medium: {
    color: 'text-yellow-600 dark:text-yellow-400',
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    border: 'border-yellow-500',
    label: 'Média',
  },
  high: {
    color: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-100 dark:bg-red-900/30',
    border: 'border-red-500',
    label: 'Alta',
  },
} as const;

export type PriorityLevel = keyof typeof priorityConfig;
