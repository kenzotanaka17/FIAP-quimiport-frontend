import { apiClient } from '@/api/client';
import type {
  ApiItemResponse,
  ApiListResponse,
  CreateProdutoRequest,
  ProdutoQuimico,
  ProdutosFiltro,
  UpdateProdutoRequest,
} from '@/types';

type RawProdutoQuimico = Partial<ProdutoQuimico> & {
  _id?: string;
  _nome?: string;
  _classeRisco?: string;
  _status?: boolean;
  _pesoUnidade?: number | null;
  _descricao?: string | null;
  _numeroOnu?: string | null;
  _grupoCompatibilidade?: string | null;
  _dataCriacao?: string;
  _dataAtualizacao?: string;
};

function normalizeProduto(raw: RawProdutoQuimico): ProdutoQuimico {
  return {
    id: raw.id ?? raw._id ?? '',
    nome: raw.nome ?? raw._nome ?? '',
    classeRisco: raw.classeRisco ?? raw._classeRisco ?? '',
    status: raw.status ?? raw._status ?? true,
    pesoUnidade: raw.pesoUnidade ?? raw._pesoUnidade ?? null,
    descricao: raw.descricao ?? raw._descricao ?? null,
    numeroOnu: raw.numeroOnu ?? raw._numeroOnu ?? null,
    grupoCompatibilidade:
      raw.grupoCompatibilidade ?? raw._grupoCompatibilidade ?? null,
    dataCriacao: raw.dataCriacao ?? raw._dataCriacao ?? '',
    dataAtualizacao: raw.dataAtualizacao ?? raw._dataAtualizacao ?? '',
  };
}

export const produtosService = {
  async list(filtros?: ProdutosFiltro): Promise<ProdutoQuimico[]> {
    const { data } = await apiClient.get<ApiListResponse<RawProdutoQuimico>>(
      '/produtos-quimicos',
      {
        params:
          filtros?.apenasAtivos !== undefined
            ? { apenasAtivos: String(filtros.apenasAtivos) }
            : undefined,
      },
    );
    return data.data.map(normalizeProduto);
  },

  async getById(id: string): Promise<ProdutoQuimico> {
    const { data } = await apiClient.get<ApiItemResponse<RawProdutoQuimico>>(
      `/produtos-quimicos/${id}`,
    );
    return normalizeProduto(data.data);
  },

  async create(payload: CreateProdutoRequest): Promise<ProdutoQuimico> {
    const { data } = await apiClient.post<ApiItemResponse<RawProdutoQuimico>>(
      '/produtos-quimicos',
      payload,
    );
    return normalizeProduto(data.data);
  },

  async update(
    id: string,
    payload: UpdateProdutoRequest,
  ): Promise<ProdutoQuimico> {
    const { data } = await apiClient.put<ApiItemResponse<RawProdutoQuimico>>(
      `/produtos-quimicos/${id}`,
      payload,
    );
    return normalizeProduto(data.data);
  },

  async inactivate(id: string): Promise<ProdutoQuimico> {
    const { data } = await apiClient.patch<ApiItemResponse<RawProdutoQuimico>>(
      `/produtos-quimicos/${id}/inativar`,
    );
    return normalizeProduto(data.data);
  },

  async reactivate(id: string): Promise<ProdutoQuimico> {
    const { data } = await apiClient.patch<ApiItemResponse<RawProdutoQuimico>>(
      `/produtos-quimicos/${id}/reativar`,
    );
    return normalizeProduto(data.data);
  },
};
