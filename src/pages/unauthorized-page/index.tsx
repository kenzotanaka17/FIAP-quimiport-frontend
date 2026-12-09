import { useNavigate } from 'react-router-dom';
import { Alert, Button } from '@/components/ui';
import { Container } from './styles';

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
