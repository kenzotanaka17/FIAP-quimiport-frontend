import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from 'react';
import styled from 'styled-components';
import { getApiErrorMessage } from '@/api/client';
import {
  Alert,
  Badge,
  Button,
  Input,
  Select,
  Table,
  type TableColumn,
} from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { produtosService } from '@/services';
import {
  CLASSES_RISCO,
  type CreateProdutoRequest,
  type ProdutoQuimico,
} from '@/types';

type StatusFilter = 'todos' | 'ativos' | 'inativos';

interface ProdutoFormState {
  nome: string;
  classeRisco: string;
  numeroOnu: string;
  pesoUnidade: string;
  grupoCompatibilidade: string;
  descricao: string;
}

const EMPTY_FORM: ProdutoFormState = {
  nome: '',
  classeRisco: '',
  numeroOnu: '',
  pesoUnidade: '',
  grupoCompatibilidade: '',
  descricao: '',
};

const CLASSE_RISCO_OPTIONS = CLASSES_RISCO.map((classe) => ({
  value: classe,
  label: classe,
}));

const STATUS_FILTER_OPTIONS = [
  { value: 'todos', label: 'Todos os status' },
  { value: 'ativos', label: 'Somente ativos' },
  { value: 'inativos', label: 'Somente inativos' },
];

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const PageHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
`;

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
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

const FormCard = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

const FormTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.6rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const FullRow = styled.div`
  grid-column: 1 / -1;
`;

const FormActions = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  gap: 1.2rem;
  margin-top: 0.4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column-reverse;
  }
`;

const FilterBar = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.6rem;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 1.6rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const ProductNameCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const ProductDescription = styled.span`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ActionsCell = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`;

const LoadingBox = styled.div`
  padding: 3.2rem;
  text-align: center;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.1rem solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
`;

function toFormState(produto: ProdutoQuimico): ProdutoFormState {
  return {
    nome: produto.nome,
    classeRisco: produto.classeRisco,
    numeroOnu: produto.numeroOnu ?? '',
    pesoUnidade:
      produto.pesoUnidade !== null ? String(produto.pesoUnidade) : '',
    grupoCompatibilidade: produto.grupoCompatibilidade ?? '',
    descricao: produto.descricao ?? '',
  };
}

function buildCreatePayload(form: ProdutoFormState): CreateProdutoRequest {
  const payload: CreateProdutoRequest = {
    nome: form.nome.trim(),
    classeRisco: form.classeRisco.trim(),
  };

  if (form.numeroOnu.trim()) payload.numeroOnu = form.numeroOnu.trim();
  if (form.grupoCompatibilidade.trim()) {
    payload.grupoCompatibilidade = form.grupoCompatibilidade.trim();
  }
  if (form.descricao.trim()) payload.descricao = form.descricao.trim();
  if (form.pesoUnidade.trim()) {
    payload.pesoUnidade = Number(form.pesoUnidade);
  }

  return payload;
}

export function ProdutosPage() {
  const { canWrite, isReadOnly } = useAuth();

  const [produtos, setProdutos] = useState<ProdutoQuimico[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [busca, setBusca] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduto, setEditingProduto] = useState<ProdutoQuimico | null>(
    null,
  );
  const [form, setForm] = useState<ProdutoFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const fetchProdutos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const lista = await produtosService.list({ apenasAtivos: false });
      setProdutos(lista);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Erro ao carregar produtos químicos.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProdutos();
  }, [fetchProdutos]);

  const classeRiscoOptions = useMemo(() => {
    if (
      editingProduto &&
      editingProduto.classeRisco &&
      !CLASSES_RISCO.some((c) => c === editingProduto.classeRisco)
    ) {
      return [
        { value: editingProduto.classeRisco, label: editingProduto.classeRisco },
        ...CLASSE_RISCO_OPTIONS,
      ];
    }
    return CLASSE_RISCO_OPTIONS;
  }, [editingProduto]);

  const filteredProdutos = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return produtos.filter((produto) => {
      if (statusFilter === 'ativos' && !produto.status) return false;
      if (statusFilter === 'inativos' && produto.status) return false;

      if (!termo) return true;
      const matchNome = produto.nome.toLowerCase().includes(termo);
      const matchOnu = (produto.numeroOnu ?? '').toLowerCase().includes(termo);
      const matchClasse = produto.classeRisco.toLowerCase().includes(termo);
      return matchNome || matchOnu || matchClasse;
    });
  }, [produtos, busca, statusFilter]);

  const openCreateForm = () => {
    setEditingProduto(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditForm = useCallback((produto: ProdutoQuimico) => {
    setEditingProduto(produto);
    setForm(toFormState(produto));
    setFormError(null);
    setIsFormOpen(true);
  }, []);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProduto(null);
    setForm(EMPTY_FORM);
    setFormError(null);
  };

  const handleFieldChange = (field: keyof ProdutoFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    if (!form.nome.trim()) {
      setFormError('O nome do produto químico é obrigatório.');
      return;
    }

    if (!form.classeRisco.trim()) {
      setFormError('A classe de risco é obrigatória.');
      return;
    }

    if (form.pesoUnidade.trim()) {
      const peso = Number(form.pesoUnidade);
      if (Number.isNaN(peso) || peso <= 0) {
        setFormError('O peso por unidade deve ser um número maior que zero.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const payload = buildCreatePayload(form);

      if (editingProduto) {
        await produtosService.update(editingProduto.id, payload);
        setSuccessMessage('Produto químico atualizado com sucesso.');
      } else {
        await produtosService.create(payload);
        setSuccessMessage('Produto químico cadastrado com sucesso.');
      }

      closeForm();
      await fetchProdutos();
    } catch (err) {
      setFormError(getApiErrorMessage(err, 'Erro ao salvar produto químico.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = useCallback(
    async (produto: ProdutoQuimico) => {
      setError(null);
      setSuccessMessage(null);
      setActionLoadingId(produto.id);

      try {
        if (produto.status) {
          await produtosService.inactivate(produto.id);
          setSuccessMessage(
            `Produto "${produto.nome}" inativado com sucesso.`,
          );
        } else {
          await produtosService.reactivate(produto.id);
          setSuccessMessage(
            `Produto "${produto.nome}" reativado com sucesso.`,
          );
        }
        await fetchProdutos();
      } catch (err) {
        setError(
          getApiErrorMessage(err, 'Erro ao alterar status do produto químico.'),
        );
      } finally {
        setActionLoadingId(null);
      }
    },
    [fetchProdutos],
  );

  const columns = useMemo<TableColumn<ProdutoQuimico>[]>(() => {
    const baseColumns: TableColumn<ProdutoQuimico>[] = [
      {
        key: 'nome',
        header: 'Produto',
        render: (produto) => (
          <ProductNameCell>
            <strong>{produto.nome}</strong>
            {produto.descricao && (
              <ProductDescription>{produto.descricao}</ProductDescription>
            )}
          </ProductNameCell>
        ),
      },
      {
        key: 'numeroOnu',
        header: 'Número ONU',
        render: (produto) => produto.numeroOnu || '—',
      },
      {
        key: 'classeRisco',
        header: 'Classe de Risco',
        render: (produto) => produto.classeRisco,
      },
      {
        key: 'status',
        header: 'Status',
        render: (produto) => (
          <Badge tone={produto.status ? 'success' : 'neutral'}>
            {produto.status ? 'Ativo' : 'Inativo'}
          </Badge>
        ),
      },
    ];

    if (canWrite) {
      baseColumns.push({
        key: 'acoes',
        header: 'Ações',
        render: (produto) => {
          const isBusy = actionLoadingId === produto.id;
          return (
            <ActionsCell>
              <Button
                size="sm"
                variant="secondary"
                disabled={isBusy}
                onClick={() => openEditForm(produto)}
              >
                Editar
              </Button>
              <Button
                size="sm"
                variant={produto.status ? 'danger' : 'ghost'}
                disabled={isBusy}
                onClick={() => void handleToggleStatus(produto)}
              >
                {isBusy
                  ? 'Salvando...'
                  : produto.status
                    ? 'Inativar'
                    : 'Reativar'}
              </Button>
            </ActionsCell>
          );
        },
      });
    }

    return baseColumns;
  }, [canWrite, actionLoadingId, openEditForm, handleToggleStatus]);

  return (
    <PageContainer>
      <PageHeader>
        <HeaderText>
          <Title>Produtos Químicos</Title>
          <Subtitle>
            Catálogo de produtos químicos, número ONU e classificação de risco
          </Subtitle>
        </HeaderText>

        {canWrite && (
          <Button onClick={isFormOpen ? closeForm : openCreateForm}>
            {isFormOpen ? 'Fechar formulário' : '+ Novo Produto'}
          </Button>
        )}
      </PageHeader>

      {isReadOnly && (
        <Alert variant="info">
          Perfil Despachante: visualização em modo somente leitura.
        </Alert>
      )}

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {successMessage && (
        <Alert variant="success" onClose={() => setSuccessMessage(null)}>
          {successMessage}
        </Alert>
      )}

      {canWrite && isFormOpen && (
        <FormCard>
          <FormTitle>
            {editingProduto
              ? `Editar Produto: ${editingProduto.nome}`
              : 'Cadastrar Produto Químico'}
          </FormTitle>

          {formError && (
            <Alert variant="error" onClose={() => setFormError(null)}>
              {formError}
            </Alert>
          )}

          <FormGrid onSubmit={handleSubmit} noValidate>
            <Input
              label="Nome do produto *"
              name="nome"
              placeholder="Ex: Ácido Sulfúrico"
              value={form.nome}
              onChange={(e) => handleFieldChange('nome', e.target.value)}
              required
            />

            <Select
              label="Classe de risco *"
              name="classeRisco"
              placeholder="Selecione uma classe de risco"
              options={classeRiscoOptions}
              value={form.classeRisco}
              onChange={(e) => handleFieldChange('classeRisco', e.target.value)}
              required
            />

            <Input
              label="Número ONU"
              name="numeroOnu"
              placeholder="Ex: 1830"
              value={form.numeroOnu}
              onChange={(e) => handleFieldChange('numeroOnu', e.target.value)}
            />

            <Input
              label="Peso por unidade (kg ou L)"
              name="pesoUnidade"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Ex: 25.5"
              value={form.pesoUnidade}
              onChange={(e) => handleFieldChange('pesoUnidade', e.target.value)}
            />

            <Input
              label="Grupo de compatibilidade"
              name="grupoCompatibilidade"
              placeholder="Ex: Grupo B"
              value={form.grupoCompatibilidade}
              onChange={(e) =>
                handleFieldChange('grupoCompatibilidade', e.target.value)
              }
            />

            <FullRow>
              <Input
                label="Descrição"
                name="descricao"
                placeholder="Detalhes adicionais sobre o produto químico"
                value={form.descricao}
                onChange={(e) => handleFieldChange('descricao', e.target.value)}
              />
            </FullRow>

            <FormActions>
              <Button
                type="button"
                variant="secondary"
                onClick={closeForm}
                disabled={submitting}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting
                  ? 'Salvando...'
                  : editingProduto
                    ? 'Salvar alterações'
                    : 'Cadastrar produto'}
              </Button>
            </FormActions>
          </FormGrid>
        </FormCard>
      )}

      <FilterBar>
        <Input
          label="Buscar produto"
          name="busca"
          placeholder="Buscar por nome, número ONU ou classe de risco..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        <Select
          label="Filtrar por status"
          name="statusFilter"
          options={STATUS_FILTER_OPTIONS}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        />
      </FilterBar>

      {loading ? (
        <LoadingBox>Carregando produtos químicos...</LoadingBox>
      ) : (
        <Table
          columns={columns}
          data={filteredProdutos}
          keyExtractor={(produto) => produto.id}
          emptyMessage="Nenhum produto químico encontrado para os filtros selecionados."
        />
      )}
    </PageContainer>
  );
}
