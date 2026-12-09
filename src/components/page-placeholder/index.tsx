import type { PagePlaceholderProps } from './props';
import { Card, Description, Title } from './styles';

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <Card>
      <Title>{title}</Title>
      <Description>{description}</Description>
    </Card>
  );
}
