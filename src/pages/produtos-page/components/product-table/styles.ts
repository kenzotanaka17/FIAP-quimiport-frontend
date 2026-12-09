import styled from 'styled-components';

export const ProductNameCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const ProductDescription = styled.span`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ActionsCell = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`;
