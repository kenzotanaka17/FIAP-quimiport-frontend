import type { ReactNode } from 'react';
import styled from 'styled-components';

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (item: T) => ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
}

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 1.4rem;
`;

const Th = styled.th`
  padding: 1.2rem 1.6rem;
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background-color: ${({ theme }) => theme.colors.background};
  border-bottom: 0.1rem solid ${({ theme }) => theme.colors.border};
  white-space: nowrap;
`;

const Td = styled.td`
  padding: 1.4rem 1.6rem;
  border-bottom: 0.1rem solid ${({ theme }) => theme.colors.border};
  vertical-align: middle;
`;

const Tr = styled.tr`
  &:last-child ${Td} {
    border-bottom: none;
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

const EmptyState = styled.div`
  padding: 3.2rem 1.6rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1.4rem;
`;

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
