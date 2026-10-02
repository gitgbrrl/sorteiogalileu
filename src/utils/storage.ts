import type { Aluno, ConfiguracaoSorteio } from '../types';
import { ALUNOS_PADRAO } from '../data/initialStudents';

const STUDENTS_KEY = 'sorteiogalileu_alunos_v3';
const CONFIG_KEY = 'sorteiogalileu_config_v2';
const THEME_KEY = 'sorteiogalileu_tema_v1';

export const CONFIG_PADRAO: ConfiguracaoSorteio = {
  modoDivisao: 'por_quantidade_grupos',
  qtdGrupos: 4,
  tamanhoGrupo: 4,
  isolarMeninas: false,
  isolarItamoji: false,
  equilibrarGenero: true,
  regrasDuplas: 'livre',
  ordemRoleta: 'rodizio',
  evitarAlunoSozinho: true,
  velocidadeRoleta: 'normal',
  paresIncompativeis: [],
};

export function carregarAlunos(): Aluno[] {
  try {
    const salvo = localStorage.getItem(STUDENTS_KEY);
    if (!salvo) return ALUNOS_PADRAO;
    const parsed = JSON.parse(salvo);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return ALUNOS_PADRAO;
  } catch (error) {
    console.error('Erro ao ler alunos do localStorage:', error);
    return ALUNOS_PADRAO;
  }
}

export function salvarAlunos(alunos: Aluno[]): void {
  try {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(alunos));
  } catch (error) {
    console.error('Erro ao salvar alunos:', error);
  }
}

export function carregarConfiguracao(): ConfiguracaoSorteio {
  try {
    const salvo = localStorage.getItem(CONFIG_KEY);
    if (!salvo) return CONFIG_PADRAO;
    const parsed = JSON.parse(salvo);
    return {
      ...CONFIG_PADRAO,
      ...parsed,
      paresIncompativeis: Array.isArray(parsed.paresIncompativeis)
        ? parsed.paresIncompativeis
        : [],
    };
  } catch (error) {
    console.error('Erro ao ler configuracao do localStorage:', error);
    return CONFIG_PADRAO;
  }
}

export function salvarConfiguracao(config: ConfiguracaoSorteio): void {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Erro ao salvar configuracao:', error);
  }
}

export function carregarTema(): 'light' | 'dark' {
  try {
    const salvo = localStorage.getItem(THEME_KEY);
    if (salvo === 'dark' || salvo === 'light') return salvo;
    return 'light'; // Tema claro padrão conforme solicitado
  } catch {
    return 'light';
  }
}

export function salvarTema(tema: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, tema);
  } catch (error) {
    console.error('Erro ao salvar tema:', error);
  }
}
