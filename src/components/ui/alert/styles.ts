import styled, { css } from 'styled-components';
import type { AlertVariant } from './props';

const VARIANT_STYLES: Record<AlertVariant, ReturnType<typeof css>> = {
  error: css`
    background-color: ${({ theme }) => theme.colors.dangerBg};
    border-color: ${({ theme }) => theme.colors.danger};
    color: ${({ theme }) => theme.colors.danger};
  `,
  success: css`
    background-color: ${({ theme }) => theme.colors.successBg};
    border-color: ${({ theme }) => theme.colors.success};
    color: ${({ theme }) => theme.colors.success};
  `,
  warning: css`
    background-color: ${({ theme }) => theme.colors.warningBg};
    border-color: ${({ theme }) => theme.colors.warning};
    color: ${({ theme }) => theme.colors.warning};
  `,
  info: css`
    background-color: ${({ theme }) => theme.colors.infoBg};
    border-color: ${({ theme }) => theme.colors.info};
    color: ${({ theme }) => theme.colors.info};
  `,
};

export const AlertBox = styled.div<{ $variant: AlertVariant }>`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.2rem;
  padding: 1.2rem 1.6rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border-left: 0.4rem solid;
  font-size: 1.4rem;

  ${({ $variant }) => VARIANT_STYLES[$variant]}
`;

export const AlertContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  color: inherit;
  font-size: 1.6rem;
  font-weight: 700;
  cursor: pointer;
  line-height: 1;
`;
