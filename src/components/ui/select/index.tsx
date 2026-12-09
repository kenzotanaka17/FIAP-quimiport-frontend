import { forwardRef } from 'react';
import type { SelectProps } from './props';
import { ErrorText, FieldWrapper, Label, StyledSelect } from './styles';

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
