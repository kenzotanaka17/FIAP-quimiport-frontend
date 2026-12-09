export const CLASSES_RISCO = [
  'Classe 1 - Explosivos',
  'Classe 2 - Gases',
  'Classe 3 - Líquidos Inflamáveis',
  'Classe 4 - Sólidos Inflamáveis',
  'Classe 5 - Substâncias Oxidantes e Peróxidos Orgânicos',
  'Classe 6 - Substâncias Tóxicas e Infectantes',
  'Classe 7 - Materiais Radioativos',
  'Classe 8 - Substâncias Corrosivas',
  'Classe 9 - Substâncias e Artigos Perigosos Diversos',
] as const;

export type ClasseRisco = (typeof CLASSES_RISCO)[number] | string;

export interface ProdutoQuimico {
  id: string;
  nome: string;
  classeRisco: ClasseRisco;
  status: boolean;
  pesoUnidade: number | null;
  descricao: string | null;
  numeroOnu: string | null;
  grupoCompatibilidade: string | null;
  dataCriacao: string;
  dataAtualizacao: string;
}

export interface CreateProdutoRequest {
  nome: string;
  classeRisco: string;
  pesoUnidade?: number;
  descricao?: string;
  numeroOnu?: string;
  grupoCompatibilidade?: string;
}

export interface UpdateProdutoRequest {
  nome?: string;
  classeRisco?: string;
  pesoUnidade?: number;
  descricao?: string;
  numeroOnu?: string;
  grupoCompatibilidade?: string;
  status?: boolean;
}

export interface ProdutosFiltro {
  apenasAtivos?: boolean;
}
