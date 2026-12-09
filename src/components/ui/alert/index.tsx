import type { AlertProps } from './props';
import { AlertBox, AlertContent, CloseButton } from './styles';

export function Alert({
  variant = 'info',
  title,
  children,
  onClose,
}: AlertProps) {
  return (
    <AlertBox role="alert" $variant={variant}>
      <AlertContent>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </AlertContent>
      {onClose && (
        <CloseButton type="button" onClick={onClose} aria-label="Fechar aviso">
          ×
        </CloseButton>
      )}
    </AlertBox>
  );
}
