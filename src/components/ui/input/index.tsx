import { forwardRef } from 'react';
import type { InputProps } from './props';
import { ErrorText, FieldWrapper, Label, StyledInput } from './styles';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, ...rest }, ref) => {
    const inputId = id ?? rest.name;

    return (
      <FieldWrapper>
        {label && <Label htmlFor={inputId}>{label}</Label>}
        <StyledInput ref={ref} id={inputId} $hasError={Boolean(error)} {...rest} />
        {error && <ErrorText>{error}</ErrorText>}
      </FieldWrapper>
    );
  },
);

Input.displayName = 'Input';
