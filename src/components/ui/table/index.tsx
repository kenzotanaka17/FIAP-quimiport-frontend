import type { TableProps } from './props';
import { EmptyState, StyledTable, TableWrapper, Td, Th, Tr } from './styles';

export function Table<T>({
  columns,
  data,
  keyExtractor,
  emptyMessage = 'Nenhum registro encontrado.',
}: TableProps<T>) {
  if (data.length === 0) {
    return (
      <TableWrapper>
        <EmptyState>{emptyMessage}</EmptyState>
      </TableWrapper>
    );
  }

  return (
    <TableWrapper>
      <StyledTable>
        <thead>
          <tr>
            {columns.map((col) => (
              <Th key={col.key}>{col.header}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <Tr key={keyExtractor(item)}>
              {columns.map((col) => (
                <Td key={col.key}>{col.render(item)}</Td>
              ))}
            </Tr>
          ))}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
}
