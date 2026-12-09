import styled from 'styled-components';

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
`;

export const Label = styled.label`
  font-size: 1.4rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const StyledInput = styled.input<{ $hasError: boolean }>`
  width: 100%;
  padding: 1rem 1.2rem;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid
    ${({ theme, $hasError }) =>
      $hasError ? theme.colors.danger : theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus {
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.danger : theme.colors.primary};
    box-shadow: 0 0 0 0.2rem
      ${({ theme, $hasError }) =>
        $hasError ? theme.colors.dangerBg : theme.colors.primaryLight};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background};
    cursor: not-allowed;
  }
`;

export const ErrorText = styled.span`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.danger};
`;
