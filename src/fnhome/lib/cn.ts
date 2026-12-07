import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn — junta classes condicionais (clsx) e resolve conflitos do Tailwind
 * (tailwind-merge). Base de todos os primitivos de UI do Funnels OS.
 *
 *   cn('px-2', condicao && 'px-4')  ->  'px-4'
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

