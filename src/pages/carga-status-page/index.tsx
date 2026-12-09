import { useParams } from 'react-router-dom';
import { PagePlaceholder } from '@/components/page-placeholder';

export function CargaStatusPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <PagePlaceholder
      title={`Atualizar Status da Carga #${id ?? ''}`}
      description="Estrutura inicial pronta (acesso restrito a Operador/Administrador). Implementar transições de status permitidas."
    />
  );
}
