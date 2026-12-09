import { Badge } from '@/components/ui';
import { CARGA_STATUS_TONE } from './constants';
import type { CargaStatusBadgeProps } from './props';

export function CargaStatusBadge({ status }: CargaStatusBadgeProps) {
  const tone = CARGA_STATUS_TONE[status] ?? 'neutral';
  return <Badge tone={tone}>{status}</Badge>;
}
