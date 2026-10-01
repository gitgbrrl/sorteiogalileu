export type Genero = 'menino' | 'menina';

export type Cidade = 'Itamoji' | 'Local' | string;

export interface Aluno {
  id: string;
  nome: string;
  genero: Genero;
  cidade: Cidade;
  presente: boolean; // false = faltou / desabilitado (riscado de vermelho)
}

export type ModoDivisao = 'por_quantidade_grupos' | 'por_tamanho_grupo';

export type RegraDuplas = 'livre' | 'mesmo_genero' | 'generos_opostos';

export type ModoSorteio = 'instantaneo' | 'roleta';

export type OrdemRoleta = 'grupo_a_grupo' | 'rodizio';

export interface ConfiguracaoSorteio {
  modoDivisao: ModoDivisao;
  qtdGrupos: number;
  tamanhoGrupo: number;
  isolarMeninas: boolean;
  isolarItamoji: boolean;
  equilibrarGenero: boolean;
  regrasDuplas: RegraDuplas;
  ordemRoleta: OrdemRoleta;
}

export interface Grupo {
  id: number;
  nome: string;
  alunos: Aluno[];
  corBadge?: string;
  destaque?: string;
}

export interface SorteioResultado {
  grupos: Grupo[];
  alunosNaoAlocados: Aluno[];
  dataHora: string;
}
