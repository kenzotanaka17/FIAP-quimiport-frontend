import { Badge, type BadgeTone } from '@/components/ui';
import type { CargaStatus } from '@/types';

const CARGA_STATUS_TONE: Record<CargaStatus, BadgeTone> = {
  Registrada: 'neutral',
  'Em análise': 'info',
  'Em inspeção': 'warning',
  Liberada: 'success',
  Bloqueada: 'danger',
  'Em movimentação': 'info',
  Finalizada: 'success',
  Cancelada: 'danger',
};

interface CargaStatusBadgeProps {
  status: CargaStatus;
}

export function CargaStatusBadge({ status }: CargaStatusBadgeProps) {
  const tone = CARGA_STATUS_TONE[status] ?? 'neutral';
  return <Badge tone={tone}>{status}</Badge>;
}
