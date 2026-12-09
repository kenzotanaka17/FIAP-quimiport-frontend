import type { ReactNode } from 'react';
import styled, { css } from 'styled-components';

export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

const TONE_STYLES: Record<BadgeTone, ReturnType<typeof css>> = {
  success: css`
    background-color: ${({ theme }) => theme.colors.successBg};
    color: ${({ theme }) => theme.colors.success};
  `,
  warning: css`
    background-color: ${({ theme }) => theme.colors.warningBg};
    color: ${({ theme }) => theme.colors.warning};
  `,
  danger: css`
    background-color: ${({ theme }) => theme.colors.dangerBg};
    color: ${({ theme }) => theme.colors.danger};
  `,
  info: css`
    background-color: ${({ theme }) => theme.colors.infoBg};
    color: ${({ theme }) => theme.colors.info};
  `,
  neutral: css`
    background-color: ${({ theme }) => theme.colors.neutralBg};
    color: ${({ theme }) => theme.colors.neutral};
  `,
};

const StyledBadge = styled.span<{ $tone: BadgeTone }>`
  display: inline-flex;
  align-items: center;
  padding: 0.4rem 1rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 1.2rem;
  font-weight: 600;
  white-space: nowrap;

  ${({ $tone }) => TONE_STYLES[$tone]}
`;

export function Badge({ tone = 'neutral', children }: BadgeProps) {
  return <StyledBadge $tone={tone}>{children}</StyledBadge>;
}
