import { CLASSES_RISCO } from '@/types';
import type { ProdutoFormState } from './props';

export const EMPTY_FORM: ProdutoFormState = {
  nome: '',
  classeRisco: '',
  numeroOnu: '',
  pesoUnidade: '',
  grupoCompatibilidade: '',
  descricao: '',
};

export const CLASSE_RISCO_OPTIONS = CLASSES_RISCO.map((classe) => ({
  value: classe,
  label: classe,
}));
