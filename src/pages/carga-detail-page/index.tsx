import { useParams } from 'react-router-dom';
import { PagePlaceholder } from '@/components/page-placeholder';

export function CargaDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <PagePlaceholder
      title={`Detalhes da Carga #${id ?? ''}`}
      description="Estrutura inicial pronta. Implementar exibição completa da carga, produto ONU/classe de risco e histórico."
    />
  );
}
