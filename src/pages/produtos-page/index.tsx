import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from 'react';
import { getApiErrorMessage } from '@/api/client';
import { Alert, Button } from '@/components/ui';
import { FilterBar } from '@/components/filter-bar';
import { useAuth } from '@/contexts/AuthContext';
import { produtosService } from '@/services';
import {
  CLASSES_RISCO,
  type CreateProdutoRequest,
  type ProdutoQuimico,
} from '@/types';
import {
  CLASSE_RISCO_OPTIONS,
  EMPTY_FORM,
} from './components/product-form/constants';
import { ProductForm } from './components/product-form';
import type { ProdutoFormState } from './components/product-form/props';
import { ProductTable } from './components/product-table';
import { STATUS_FILTER_OPTIONS } from './constants';
import type { StatusFilter } from './props';
import {
  HeaderText,
  LoadingBox,
  PageContainer,
  PageHeader,
  Subtitle,
  Title,
} from './styles';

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
      !CLASSES_RISCO.some((classe) => classe === editingProduto.classeRisco)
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
    setForm((previous) => ({ ...previous, [field]: value }));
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
          setSuccessMessage(`Produto "${produto.nome}" inativado com sucesso.`);
        } else {
          await produtosService.reactivate(produto.id);
          setSuccessMessage(`Produto "${produto.nome}" reativado com sucesso.`);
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
        <ProductForm
          form={form}
          editingProduto={editingProduto}
          formError={formError}
          submitting={submitting}
          classeRiscoOptions={classeRiscoOptions}
          onSubmit={handleSubmit}
          onFieldChange={handleFieldChange}
          onClose={closeForm}
          onDismissError={() => setFormError(null)}
        />
      )}

      <FilterBar
        searchLabel="Buscar produto"
        searchName="busca"
        searchPlaceholder="Buscar por nome, número ONU ou classe de risco..."
        searchValue={busca}
        onSearchChange={setBusca}
        filterLabel="Filtrar por status"
        filterName="statusFilter"
        filterOptions={STATUS_FILTER_OPTIONS}
        filterValue={statusFilter}
        onFilterChange={(value) => setStatusFilter(value as StatusFilter)}
      />

      {loading ? (
        <LoadingBox>Carregando produtos químicos...</LoadingBox>
      ) : (
        <ProductTable
          produtos={filteredProdutos}
          canWrite={canWrite}
          actionLoadingId={actionLoadingId}
          onEdit={openEditForm}
          onToggleStatus={handleToggleStatus}
        />
      )}
    </PageContainer>
  );
}
