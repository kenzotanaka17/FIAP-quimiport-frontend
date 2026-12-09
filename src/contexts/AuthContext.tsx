import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { registerUnauthorizedHandler } from '@/api/client';
import { authService } from '@/services';
import type {
  AuthUser,
  LoginRequest,
  LoginTipoUsuario,
  UserRole,
} from '@/types';
import { authStorage } from '@/utils/authStorage';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isReadOnly: boolean;
  canWrite: boolean;
  hasRole: (allowedRoles: UserRole[]) => boolean;
  login: (tipo: LoginTipoUsuario, credentials: LoginRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const WRITE_ROLES: readonly UserRole[] = ['ADMINISTRADOR', 'OPERADOR'];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => authStorage.getToken());
  const [user, setUser] = useState<AuthUser | null>(() => authStorage.getUser());

  const logout = useCallback(() => {
    authStorage.clear();
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(logout);
    return () => registerUnauthorizedHandler(null);
  }, [logout]);

  const login = useCallback(
    async (tipo: LoginTipoUsuario, credentials: LoginRequest) => {
      const response = await authService.login(tipo, credentials);
      authStorage.setToken(response.token);
      authStorage.setUser(response.usuario);
      setToken(response.token);
      setUser(response.usuario);
    },
    [],
  );

  const hasRole = useCallback(
    (allowedRoles: UserRole[]) => {
      if (!user) return false;
      return allowedRoles.includes(user.perfil);
    },
    [user],
  );

  const value = useMemo<AuthContextValue>(() => {
    const isAuthenticated = Boolean(token && user);
    const canWrite = Boolean(user && WRITE_ROLES.includes(user.perfil));
    const isReadOnly = Boolean(user && user.perfil === 'DESPACHANTE');

    return {
      user,
      token,
      isAuthenticated,
      isReadOnly,
      canWrite,
      hasRole,
      login,
      logout,
    };
  }, [token, user, hasRole, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider.');
  }
  return context;
}
