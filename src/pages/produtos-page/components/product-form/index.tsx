import { Alert, Button, Input, Select } from '@/components/ui';
import type { ProductFormProps } from './props';
import { FormActions, FormCard, FormGrid, FormTitle, FullRow } from './styles';

export function ProductForm({
  form,
  editingProduto,
  formError,
  submitting,
  classeRiscoOptions,
  onSubmit,
  onFieldChange,
  onClose,
  onDismissError,
}: ProductFormProps) {
  return (
    <FormCard>
      <FormTitle>
        {editingProduto
          ? `Editar Produto: ${editingProduto.nome}`
          : 'Cadastrar Produto Químico'}
      </FormTitle>

      {formError && (
        <Alert variant="error" onClose={onDismissError}>
          {formError}
        </Alert>
      )}

      <FormGrid onSubmit={onSubmit} noValidate>
        <Input
          label="Nome do produto *"
          name="nome"
          placeholder="Ex: Ácido Sulfúrico"
          value={form.nome}
          onChange={(event) => onFieldChange('nome', event.target.value)}
          required
        />

        <Select
          label="Classe de risco *"
          name="classeRisco"
          placeholder="Selecione uma classe de risco"
          options={classeRiscoOptions}
          value={form.classeRisco}
          onChange={(event) =>
            onFieldChange('classeRisco', event.target.value)
          }
          required
        />

        <Input
          label="Número ONU"
          name="numeroOnu"
          placeholder="Ex: 1830"
          value={form.numeroOnu}
          onChange={(event) => onFieldChange('numeroOnu', event.target.value)}
        />

        <Input
          label="Peso por unidade (kg ou L)"
          name="pesoUnidade"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Ex: 25.5"
          value={form.pesoUnidade}
          onChange={(event) =>
            onFieldChange('pesoUnidade', event.target.value)
          }
        />

        <Input
          label="Grupo de compatibilidade"
          name="grupoCompatibilidade"
          placeholder="Ex: Grupo B"
          value={form.grupoCompatibilidade}
          onChange={(event) =>
            onFieldChange('grupoCompatibilidade', event.target.value)
          }
        />

        <FullRow>
          <Input
            label="Descrição"
            name="descricao"
            placeholder="Detalhes adicionais sobre o produto químico"
            value={form.descricao}
            onChange={(event) => onFieldChange('descricao', event.target.value)}
          />
        </FullRow>

        <FormActions>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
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
  );
}
