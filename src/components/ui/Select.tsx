import { forwardRef, type SelectHTMLAttributes } from 'react';
import styled from 'styled-components';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
`;

const Label = styled.label`
  font-size: 1.4rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const StyledSelect = styled.select<{ $hasError: boolean }>`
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

  &:focus {
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.danger : theme.colors.primary};
    box-shadow: 0 0 0 0.2rem
      ${({ theme, $hasError }) =>
        $hasError ? theme.colors.dangerBg : theme.colors.primaryLight};
  }
`;

const ErrorText = styled.span`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.danger};
`;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, id, ...rest }, ref) => {
    const selectId = id ?? rest.name;

    return (
      <FieldWrapper>
        {label && <Label htmlFor={selectId}>{label}</Label>}
        <StyledSelect
          ref={ref}
          id={selectId}
          $hasError={Boolean(error)}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </StyledSelect>
        {error && <ErrorText>{error}</ErrorText>}
      </FieldWrapper>
    );
  },
);

Select.displayName = 'Select';
