import { useState, useEffect } from 'react';

/**
 * Hook que implementa o padrão Debounce
 * Atrasa a atualização do valor até que o usuário pare de fazer ações por um tempo
 *
 * @param value - Valor a ser "debouncado"
 * @param delay - Tempo de espera em ms (padrão: 500ms)
 * @returns Valor atrasado/debouncado
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // 1. Criar timeout para atualizar o valor após o delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // 2. Cleanup: cancelar timeout se 'value' mudar antes do delay
    // Isso garante que apenas a última mudança seja aplicada
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
