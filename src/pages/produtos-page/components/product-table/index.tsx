import { useMemo } from 'react';
import { Badge, Button, Table, type TableColumn } from '@/components/ui';
import type { ProdutoQuimico } from '@/types';
import type { ProductTableProps } from './props';
import { ActionsCell, ProductDescription, ProductNameCell } from './styles';

export function ProductTable({
  produtos,
  canWrite,
  actionLoadingId,
  onEdit,
  onToggleStatus,
}: ProductTableProps) {
  const columns = useMemo<TableColumn<ProdutoQuimico>[]>(() => {
    const baseColumns: TableColumn<ProdutoQuimico>[] = [
      {
        key: 'nome',
        header: 'Produto',
        render: (produto) => (
          <ProductNameCell>
            <strong>{produto.nome}</strong>
            {produto.descricao && (
              <ProductDescription>{produto.descricao}</ProductDescription>
            )}
          </ProductNameCell>
        ),
      },
      {
        key: 'numeroOnu',
        header: 'Número ONU',
        render: (produto) => produto.numeroOnu || '—',
      },
      {
        key: 'classeRisco',
        header: 'Classe de Risco',
        render: (produto) => produto.classeRisco,
      },
      {
        key: 'status',
        header: 'Status',
        render: (produto) => (
          <Badge tone={produto.status ? 'success' : 'neutral'}>
            {produto.status ? 'Ativo' : 'Inativo'}
          </Badge>
        ),
      },
    ];

    if (canWrite) {
      baseColumns.push({
        key: 'acoes',
        header: 'Ações',
        render: (produto) => {
          const isBusy = actionLoadingId === produto.id;
          return (
            <ActionsCell>
              <Button
                size="sm"
                variant="secondary"
                disabled={isBusy}
                onClick={() => onEdit(produto)}
              >
                Editar
              </Button>
              <Button
                size="sm"
                variant={produto.status ? 'danger' : 'ghost'}
                disabled={isBusy}
                onClick={() => onToggleStatus(produto)}
              >
                {isBusy
                  ? 'Salvando...'
                  : produto.status
                    ? 'Inativar'
                    : 'Reativar'}
              </Button>
            </ActionsCell>
          );
        },
      });
    }

    return baseColumns;
  }, [canWrite, actionLoadingId, onEdit, onToggleStatus]);

  return (
    <Table
      columns={columns}
      data={produtos}
      keyExtractor={(produto) => produto.id}
      emptyMessage="Nenhum produto químico encontrado para os filtros selecionados."
    />
  );
}
