import type { BadgeTone } from '@/components/ui';
import type { CargaStatus } from '@/types';

export const CARGA_STATUS_TONE: Record<CargaStatus, BadgeTone> = {
  Registrada: 'neutral',
  'Em análise': 'info',
  'Em inspeção': 'warning',
  Liberada: 'success',
  Bloqueada: 'danger',
  'Em movimentação': 'info',
  Finalizada: 'success',
  Cancelada: 'danger',
};
