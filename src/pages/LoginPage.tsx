import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { getApiErrorMessage } from '@/api/client';
import { Alert, Button, Input, Select } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import type { LoginTipoUsuario } from '@/types';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.4rem;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Card = styled.div`
  width: 100%;
  max-width: 42rem;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Subtitle = styled.p`
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

const TIPO_OPTIONS = [
  { value: 'operador', label: 'Operador / Administrador' },
  { value: 'despachante', label: 'Despachante' },
];

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [tipo, setTipo] = useState<LoginTipoUsuario>('operador');
  const [loginValue, setLoginValue] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/cargas" replace />;
  }

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || '/cargas';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!loginValue.trim() || !senha.trim()) {
      setError('Informe login e senha para continuar.');
      return;
    }

    setSubmitting(true);
    try {
      await login(tipo, { login: loginValue.trim(), senha });
      navigate(from, { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Falha ao autenticar.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageWrapper>
      <Card>
        <Header>
          <Title>QuimiPort</Title>
          <Subtitle>
            Gerenciamento Portuário de Cargas Químicas — Porto de Santos
          </Subtitle>
        </Header>

        {error && (
          <Alert variant="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit} noValidate>
          <Select
            label="Perfil de acesso"
            name="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value as LoginTipoUsuario)}
            options={TIPO_OPTIONS}
          />

          <Input
            label="Login"
            name="login"
            type="text"
            autoComplete="username"
            placeholder="Digite seu login"
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
            required
          />

          <Input
            label="Senha"
            name="senha"
            type="password"
            autoComplete="current-password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Entrando...' : 'Entrar'}
          </Button>
        </Form>
      </Card>
    </PageWrapper>
  );
}
