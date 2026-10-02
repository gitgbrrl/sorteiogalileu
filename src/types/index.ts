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

export type VelocidadeRoleta = 'rapida' | 'normal' | 'lenta';

export interface ParIncompativel {
  id: string;
  alunoId1: string;
  alunoId2: string;
}

export interface ConfiguracaoSorteio {
  modoDivisao: ModoDivisao;
  qtdGrupos: number;
  tamanhoGrupo: number;
  isolarMeninas: boolean;
  isolarItamoji: boolean;
  equilibrarGenero: boolean;
  regrasDuplas: RegraDuplas;
  ordemRoleta: OrdemRoleta;
  evitarAlunoSozinho: boolean; // Se for ímpar ou sobrar 1 aluno, transforma automaticamente em trio (ex: 6 duplas e 1 trio)
  velocidadeRoleta: VelocidadeRoleta;
  paresIncompativeis: ParIncompativel[];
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
