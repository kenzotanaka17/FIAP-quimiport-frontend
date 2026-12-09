import { apiClient } from '@/api/client';
import type {
  ApiItemResponse,
  ApiListResponse,
  CargaQuimica,
  CargaStatus,
  CargasFiltro,
  CreateCargaRequest,
  UpdateCargaStatusRequest,
} from '@/types';

type RawCargaQuimica = Partial<CargaQuimica> & {
  _id?: string;
  _codigoCarga?: string;
  _idProduto?: string;
  _quantidade?: number;
  _unidadeMedida?: string;
  _origem?: string;
  _destino?: string;
  _responsavelTecnico?: string;
  _documentacaoObrigatoria?: boolean;
  _statusAtual?: CargaStatus;
  _idRemetente?: string | null;
  _idResponsavelTecnico?: string | null;
  _dataEntrada?: string;
  _dataSaida?: string | null;
  _dataCriacao?: string;
  _dataAtualizacao?: string;
};

function normalizeCarga(raw: RawCargaQuimica): CargaQuimica {
  return {
    id: raw.id ?? raw._id ?? '',
    codigoCarga: raw.codigoCarga ?? raw._codigoCarga ?? '',
    idProduto: raw.idProduto ?? raw._idProduto ?? '',
    quantidade: Number(raw.quantidade ?? raw._quantidade ?? 0),
    unidadeMedida: raw.unidadeMedida ?? raw._unidadeMedida ?? '',
    origem: raw.origem ?? raw._origem ?? '',
    destino: raw.destino ?? raw._destino ?? '',
    responsavelTecnico:
      raw.responsavelTecnico ?? raw._responsavelTecnico ?? '',
    documentacaoObrigatoria:
      raw.documentacaoObrigatoria ?? raw._documentacaoObrigatoria ?? false,
    statusAtual:
      raw.statusAtual ?? raw._statusAtual ?? ('Registrada' as CargaStatus),
    idRemetente: raw.idRemetente ?? raw._idRemetente ?? null,
    idResponsavelTecnico:
      raw.idResponsavelTecnico ?? raw._idResponsavelTecnico ?? null,
    dataEntrada: raw.dataEntrada ?? raw._dataEntrada ?? '',
    dataSaida: raw.dataSaida ?? raw._dataSaida ?? null,
    dataCriacao: raw.dataCriacao ?? raw._dataCriacao ?? '',
    dataAtualizacao: raw.dataAtualizacao ?? raw._dataAtualizacao ?? '',
  };
}

export const cargasService = {
  async list(filtros?: CargasFiltro): Promise<CargaQuimica[]> {
    const params: Record<string, string> = {};
    if (filtros?.status) params.status = filtros.status;
    if (filtros?.idProduto) params.idProduto = filtros.idProduto;
    if (filtros?.codigoCarga) params.codigoCarga = filtros.codigoCarga;

    const { data } = await apiClient.get<ApiListResponse<RawCargaQuimica>>(
      '/cargas-quimicas',
      { params },
    );
    return data.data.map(normalizeCarga);
  },

  async getById(id: string): Promise<CargaQuimica> {
    const { data } = await apiClient.get<ApiItemResponse<RawCargaQuimica>>(
      `/cargas-quimicas/${id}`,
    );
    return normalizeCarga(data.data);
  },

  async create(payload: CreateCargaRequest): Promise<CargaQuimica> {
    const { data } = await apiClient.post<ApiItemResponse<RawCargaQuimica>>(
      '/cargas-quimicas',
      payload,
    );
    return normalizeCarga(data.data);
  },

  async updateStatus(
    id: string,
    payload: UpdateCargaStatusRequest,
  ): Promise<CargaQuimica> {
    const { data } = await apiClient.patch<ApiItemResponse<RawCargaQuimica>>(
      `/cargas-quimicas/${id}/status`,
      payload,
    );
    return normalizeCarga(data.data);
  },

  async bloquear(id: string, motivo?: string): Promise<CargaQuimica> {
    const { data } = await apiClient.patch<ApiItemResponse<RawCargaQuimica>>(
      `/cargas-quimicas/${id}/bloquear`,
      motivo ? { motivo } : undefined,
    );
    return normalizeCarga(data.data);
  },

  async liberar(id: string): Promise<CargaQuimica> {
    const { data } = await apiClient.patch<ApiItemResponse<RawCargaQuimica>>(
      `/cargas-quimicas/${id}/liberar`,
    );
    return normalizeCarga(data.data);
  },

  async cancelar(id: string): Promise<CargaQuimica> {
    const { data } = await apiClient.patch<ApiItemResponse<RawCargaQuimica>>(
      `/cargas-quimicas/${id}/cancelar`,
    );
    return normalizeCarga(data.data);
  },

  async validarDocumentacao(id: string): Promise<CargaQuimica> {
    const { data } = await apiClient.patch<ApiItemResponse<RawCargaQuimica>>(
      `/cargas-quimicas/${id}/documentacao`,
    );
    return normalizeCarga(data.data);
  },
};
