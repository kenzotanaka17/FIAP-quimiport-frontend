import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Alert, Button } from '@/components/ui';

const Container = styled.div`
  max-width: 56rem;
  margin: 4rem auto;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

export function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <Container>
      <Alert variant="warning" title="Acesso restrito">
        Seu perfil não possui permissão para acessar esta funcionalidade.
      </Alert>
      <div>
        <Button onClick={() => navigate('/cargas', { replace: true })}>
          Voltar para Cargas
        </Button>
      </div>
    </Container>
  );
}
