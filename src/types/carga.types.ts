export type CargaStatus =
  | 'Registrada'
  | 'Em análise'
  | 'Em inspeção'
  | 'Liberada'
  | 'Bloqueada'
  | 'Em movimentação'
  | 'Finalizada'
  | 'Cancelada';

/**
 * Mapa oficial de transições permitidas conforme `CargaQuimica.TRANSIÇÕES_PERMITIDAS` no backend.
 */
export const CARGA_STATUS_TRANSITIONS: Record<CargaStatus, CargaStatus[]> = {
  Registrada: ['Em análise', 'Cancelada'],
  'Em análise': ['Em inspeção', 'Cancelada'],
  'Em inspeção': ['Liberada', 'Bloqueada', 'Cancelada'],
  Liberada: ['Em movimentação', 'Cancelada'],
  Bloqueada: ['Em inspeção', 'Cancelada'],
  'Em movimentação': ['Finalizada'],
  Finalizada: [],
  Cancelada: [],
};

export interface CargaQuimica {
  id: string;
  codigoCarga: string;
  idProduto: string;
  quantidade: number;
  unidadeMedida: string;
  origem: string;
  destino: string;
  responsavelTecnico: string;
  documentacaoObrigatoria: boolean;
  statusAtual: CargaStatus;
  idRemetente: string | null;
  idResponsavelTecnico: string | null;
  dataEntrada: string;
  dataSaida: string | null;
  dataCriacao: string;
  dataAtualizacao: string;
}

export interface CreateCargaRequest {
  codigoCarga: string;
  idProduto: string;
  quantidade: number;
  unidadeMedida: string;
  origem: string;
  destino: string;
  responsavelTecnico: string;
  documentacaoObrigatoria?: boolean;
  idRemetente?: string;
  idResponsavelTecnico?: string;
}

export interface UpdateCargaStatusRequest {
  status: CargaStatus;
}

export interface CargasFiltro {
  status?: CargaStatus | '';
  idProduto?: string;
  codigoCarga?: string;
}
