import type { FormEventHandler } from 'react';
import type { SelectOption } from '@/components/ui';
import type { ProdutoQuimico } from '@/types';

export interface ProdutoFormState {
  nome: string;
  classeRisco: string;
  numeroOnu: string;
  pesoUnidade: string;
  grupoCompatibilidade: string;
  descricao: string;
}

export interface ProductFormProps {
  form: ProdutoFormState;
  editingProduto: ProdutoQuimico | null;
  formError: string | null;
  submitting: boolean;
  classeRiscoOptions: SelectOption[];
  onSubmit: FormEventHandler<HTMLFormElement>;
  onFieldChange: (field: keyof ProdutoFormState, value: string) => void;
  onClose: () => void;
  onDismissError: () => void;
}
