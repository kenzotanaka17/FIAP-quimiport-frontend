import type { BadgeProps } from './props';
import { StyledBadge } from './styles';

export function Badge({ tone = 'neutral', children }: BadgeProps) {
  return <StyledBadge $tone={tone}>{children}</StyledBadge>;
}
