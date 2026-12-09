export type UserRole = 'ADMINISTRADOR' | 'OPERADOR' | 'DESPACHANTE';

export type LoginTipoUsuario = 'operador' | 'despachante';

export interface AuthUser {
  id: number | string;
  nome: string;
  login: string;
  perfil: UserRole;
}

export interface LoginRequest {
  login: string;
  senha: string;
}

/**
 * Contrato de resposta de autenticação.
 * Ajustar nomes de campos caso o backend retorne `operador`/`despachante` no lugar de `usuario`.
 */
export interface LoginResponse {
  token: string;
  usuario: AuthUser;
}
