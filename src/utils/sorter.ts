import type { Aluno, ConfiguracaoSorteio, Grupo, SorteioResultado, OrdemRoleta } from '../types';

/**
 * Embaralha um array usando o algoritmo Fisher-Yates
 */
export function embaralhar<T>(array: T[]): T[] {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export interface PassoRoleta {
  indicePasso: number;
  aluno: Aluno;
  grupoId: number;
  grupoNome: string;
}

/**
 * Motor principal de sorteio de grupos com suporte a regras de negócio
 */
export function sortearGrupos(
  todosAlunos: Aluno[],
  config: ConfiguracaoSorteio
): SorteioResultado {
  // Filtra apenas alunos presentes
  const presentes = todosAlunos.filter((a) => a.presente);

  if (presentes.length === 0) {
    return {
      grupos: [],
      alunosNaoAlocados: [],
      dataHora: new Date().toLocaleString('pt-BR'),
    };
  }

  // Determina quantidade de grupos e tamanho alvo
  let numGrupos = 1;
  let capacidadeAlvo = 1;

  if (config.modoDivisao === 'por_quantidade_grupos') {
    numGrupos = Math.max(1, Math.min(config.qtdGrupos, presentes.length));
    capacidadeAlvo = Math.ceil(presentes.length / numGrupos);
  } else {
    capacidadeAlvo = Math.max(1, config.tamanhoGrupo);
    numGrupos = Math.max(1, Math.ceil(presentes.length / capacidadeAlvo));
  }

  // Inicializa a lista de grupos
  const grupos: Grupo[] = Array.from({ length: numGrupos }, (_, i) => ({
    id: i + 1,
    nome: `Grupo ${i + 1}`,
    alunos: [],
  }));

  let pool = embaralhar([...presentes]);

  // REGRA 1: Isolar pessoas de Itamoji em grupo(s) próprio(s)
  if (config.isolarItamoji) {
    const alunosItamoji = pool.filter((a) => a.cidade.toLowerCase() === 'itamoji');
    pool = pool.filter((a) => a.cidade.toLowerCase() !== 'itamoji');

    if (alunosItamoji.length > 0) {
      // Designa o Grupo 1 (ou mais se necessário) como Grupo Itamoji
      let grupoIdx = 0;
      grupos[grupoIdx].nome = 'Grupo Itamoji';
      grupos[grupoIdx].destaque = 'Itamoji';

      for (const itamojense of alunosItamoji) {
        if (grupos[grupoIdx].alunos.length >= capacidadeAlvo && grupoIdx < grupos.length - 1) {
          grupoIdx++;
          grupos[grupoIdx].nome = `Grupo Itamoji ${grupoIdx + 1}`;
          grupos[grupoIdx].destaque = 'Itamoji';
        }
        grupos[grupoIdx].alunos.push(itamojense);
      }
    }
  }

  // REGRA 2: Isolar grupo de Meninas
  if (config.isolarMeninas) {
    const meninas = pool.filter((a) => a.genero === 'menina');
    pool = pool.filter((a) => a.genero !== 'menina');

    if (meninas.length > 0) {
      // Encontra o próximo grupo disponível que ainda não esteja cheio
      let grupoIdx = grupos.findIndex((g) => g.alunos.length < capacidadeAlvo);
      if (grupoIdx === -1) grupoIdx = 0;

      grupos[grupoIdx].nome = 'Grupo das Meninas';
      grupos[grupoIdx].destaque = 'Meninas';

      for (const menina of meninas) {
        if (grupos[grupoIdx].alunos.length >= capacidadeAlvo && grupoIdx < grupos.length - 1) {
          grupoIdx++;
          grupos[grupoIdx].nome = `Grupo das Meninas ${grupoIdx + 1}`;
          grupos[grupoIdx].destaque = 'Meninas';
        }
        grupos[grupoIdx].alunos.push(menina);
      }
    }
  }

  // REGRA 3: Modo Duplas (capacidade = 2) com restrição de gênero
  const eDuplas = capacidadeAlvo === 2 || (config.modoDivisao === 'por_quantidade_grupos' && Math.floor(presentes.length / numGrupos) === 2);
  
  if (eDuplas && config.regrasDuplas === 'mesmo_genero') {
    const meninos = pool.filter((a) => a.genero === 'menino');
    const meninas = pool.filter((a) => a.genero === 'menina');

    // Distribui pares de meninos
    distribuirListaEmGrupos(meninos, grupos, capacidadeAlvo);
    // Distribui pares de meninas
    distribuirListaEmGrupos(meninas, grupos, capacidadeAlvo);
    pool = [];
  } else if (eDuplas && config.regrasDuplas === 'generos_opostos') {
    const meninos = pool.filter((a) => a.genero === 'menino');
    const meninas = pool.filter((a) => a.genero === 'menina');

    // Coloca 1 menino e 1 menina por grupo
    for (const g of grupos) {
      if (g.alunos.length < capacidadeAlvo && meninos.length > 0) {
        g.alunos.push(meninos.pop()!);
      }
      if (g.alunos.length < capacidadeAlvo && meninas.length > 0) {
        g.alunos.push(meninas.pop()!);
      }
    }
    // O que sobrar (se número ímpar) distribui
    pool = [...meninos, ...meninas];
  }

  // REGRA 4: Equilibrar gênero entre os grupos restantes
  if (pool.length > 0 && config.equilibrarGenero && !config.isolarMeninas) {
    const meninas = pool.filter((a) => a.genero === 'menina');
    const meninos = pool.filter((a) => a.genero === 'menino');

    // Intercala distribuição para que cada grupo receba proporção balanceada
    while (meninas.length > 0) {
      // Procura grupo com menos alunos e que ainda tenha vaga
      const grupoAlvo = encontrarGrupoComMenosAlunos(grupos, capacidadeAlvo);
      if (!grupoAlvo) break;
      grupoAlvo.alunos.push(meninas.pop()!);
    }

    while (meninos.length > 0) {
      const grupoAlvo = encontrarGrupoComMenosAlunos(grupos, capacidadeAlvo);
      if (!grupoAlvo) break;
      grupoAlvo.alunos.push(meninos.pop()!);
    }

    pool = [...meninas, ...meninos];
  } else if (pool.length > 0) {
    // Distribuição padrão rodízio
    distribuirListaEmGrupos(pool, grupos, capacidadeAlvo);
    pool = [];
  }

  // Se restou algum aluno devido a saturação de capacidade fixa, aloca nos menores grupos
  if (pool.length > 0) {
    for (const sobrou of pool) {
      grupos.sort((a, b) => a.alunos.length - b.alunos.length);
      grupos[0].alunos.push(sobrou);
    }
  }

  // Filtra grupos que porventura ficaram vazios (se número de grupos foi maior que alunos)
  const gruposFinais = grupos.filter((g) => g.alunos.length > 0);

  return {
    grupos: gruposFinais,
    alunosNaoAlocados: [],
    dataHora: new Date().toLocaleString('pt-BR'),
  };
}

function encontrarGrupoComMenosAlunos(grupos: Grupo[], capacidadeAlvo: number): Grupo | null {
  const gruposComVaga = grupos.filter((g) => g.alunos.length < capacidadeAlvo);
  if (gruposComVaga.length > 0) {
    return gruposComVaga.sort((a, b) => a.alunos.length - b.alunos.length)[0];
  }
  // Se todos atingiram capacidadeAlvo, pega o menor global
  return [...grupos].sort((a, b) => a.alunos.length - b.alunos.length)[0];
}

function distribuirListaEmGrupos(lista: Aluno[], grupos: Grupo[], capacidadeAlvo: number): void {
  for (const aluno of lista) {
    const grupoAlvo = encontrarGrupoComMenosAlunos(grupos, capacidadeAlvo);
    if (grupoAlvo) {
      grupoAlvo.alunos.push(aluno);
    }
  }
}

/**
 * Gera a sequência ordenada de sorteio para a Roleta de acordo com o modo escolhido
 * ('grupo_a_grupo' ou 'rodizio')
 */
export function gerarSequenciaRoleta(
  grupos: Grupo[],
  ordem: OrdemRoleta
): PassoRoleta[] {
  const passos: PassoRoleta[] = [];

  if (ordem === 'grupo_a_grupo') {
    // Sorteia todos os integrantes do Grupo 1, depois Grupo 2, etc.
    let passoNum = 1;
    for (const grupo of grupos) {
      for (const aluno of grupo.alunos) {
        passos.push({
          indicePasso: passoNum++,
          aluno,
          grupoId: grupo.id,
          grupoNome: grupo.nome,
        });
      }
    }
  } else {
    // Rodízio: 1º aluno do Grupo 1, 1º do Grupo 2, ..., 2º do Grupo 1, 2º do Grupo 2...
    let maxAlunos = 0;
    for (const grupo of grupos) {
      if (grupo.alunos.length > maxAlunos) {
        maxAlunos = grupo.alunos.length;
      }
    }

    let passoNum = 1;
    for (let pos = 0; pos < maxAlunos; pos++) {
      for (const grupo of grupos) {
        if (pos < grupo.alunos.length) {
          passos.push({
            indicePasso: passoNum++,
            aluno: grupo.alunos[pos],
            grupoId: grupo.id,
            grupoNome: grupo.nome,
          });
        }
      }
    }
  }

  return passos;
}
