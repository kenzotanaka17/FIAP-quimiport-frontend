import type { StatusFilter } from './props';

export const STATUS_FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'todos', label: 'Todos os status' },
  { value: 'ativos', label: 'Somente ativos' },
  { value: 'inativos', label: 'Somente inativos' },
];
