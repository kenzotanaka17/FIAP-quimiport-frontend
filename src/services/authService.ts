import { apiClient } from '@/api/client';
import type { LoginRequest, LoginResponse, LoginTipoUsuario } from '@/types';

const AUTH_ENDPOINTS: Record<LoginTipoUsuario, string> = {
  operador: '/operadores/autenticacao',
  despachante: '/despachantes/autenticacao',
};

export const authService = {
  async login(
    tipo: LoginTipoUsuario,
    credentials: LoginRequest,
  ): Promise<LoginResponse> {
    const endpoint = AUTH_ENDPOINTS[tipo];
    const { data } = await apiClient.post<LoginResponse>(endpoint, credentials);
    return data;
  },
};
