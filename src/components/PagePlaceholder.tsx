import styled from 'styled-components';

interface PagePlaceholderProps {
  title: string;
  description: string;
}

const Card = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Description = styled.p`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <Card>
      <Title>{title}</Title>
      <Description>{description}</Description>
    </Card>
  );
}
