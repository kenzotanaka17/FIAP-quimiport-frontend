import type { ProdutoQuimico } from '@/types';

export interface ProductTableProps {
  produtos: ProdutoQuimico[];
  canWrite: boolean;
  actionLoadingId: string | null;
  onEdit: (produto: ProdutoQuimico) => void;
  onToggleStatus: (produto: ProdutoQuimico) => void;
}
