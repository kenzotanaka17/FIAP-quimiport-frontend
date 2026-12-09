import styled from 'styled-components';

export const FilterBarContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 1.6rem;
`;

export const FilterBarTitle = styled.h2`
  font-size: 1.6rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const FilterFields = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.6rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;
