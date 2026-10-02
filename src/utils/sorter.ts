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

export interface InfoDistribuicao {
  numGrupos: number;
  descricao: string;
  duplas: number;
  trios: number;
  quartetos: number;
  outros: string;
  temTrioExtra: boolean;
}

/**
 * Calcula antecipadamente a distribuição exata dos alunos nos grupos
 * Ex: 15 alunos -> "6 duplas e 1 trio"
 */
export function calcularDistribuicaoGrupos(
  totalPresentes: number,
  config: ConfiguracaoSorteio
): InfoDistribuicao {
  if (totalPresentes <= 0) {
    return {
      numGrupos: 0,
      descricao: 'Nenhum aluno presente',
      duplas: 0,
      trios: 0,
      quartetos: 0,
      outros: '',
      temTrioExtra: false,
    };
  }

  let numGrupos = 1;

  if (config.modoDivisao === 'por_quantidade_grupos') {
    numGrupos = Math.max(1, Math.min(config.qtdGrupos, totalPresentes));
  } else {
    const tamanho = Math.max(1, config.tamanhoGrupo);
    // Se configurado para evitar aluno sozinho e sobrar apenas 1 aluno (ex: 15 alunos em duplas -> 15 % 2 === 1)
    if (config.evitarAlunoSozinho && totalPresentes > tamanho && totalPresentes % tamanho === 1) {
      numGrupos = Math.max(1, Math.floor(totalPresentes / tamanho));
    } else {
      numGrupos = Math.max(1, Math.ceil(totalPresentes / tamanho));
    }
  }

  const base = Math.floor(totalPresentes / numGrupos);
  const resto = totalPresentes % numGrupos;

  const qtdBaseMaisUm = resto;
  const qtdBase = numGrupos - resto;

  let duplas = 0;
  let trios = 0;
  let quartetos = 0;
  let temTrioExtra = false;

  const registrar = (tamanho: number, qtd: number) => {
    if (tamanho === 2) duplas += qtd;
    else if (tamanho === 3) trios += qtd;
    else if (tamanho === 4) quartetos += qtd;
  };

  if (qtdBaseMaisUm > 0) {
    registrar(base + 1, qtdBaseMaisUm);
  }
  registrar(base, qtdBase);

  let descricao = '';

  if (base === 2 && qtdBaseMaisUm > 0 && base + 1 === 3) {
    temTrioExtra = true;
    descricao = `${qtdBase} ${qtdBase === 1 ? 'dupla' : 'duplas'} e ${qtdBaseMaisUm} ${qtdBaseMaisUm === 1 ? 'trio' : 'trios'}`;
  } else if (resto === 0) {
    if (base === 2) {
      descricao = `${numGrupos} ${numGrupos === 1 ? 'dupla' : 'duplas'}`;
    } else if (base === 3) {
      descricao = `${numGrupos} ${numGrupos === 1 ? 'trio' : 'trios'}`;
    } else if (base === 4) {
      descricao = `${numGrupos} quartetos`;
    } else {
      descricao = `${numGrupos} grupos de ${base} alunos`;
    }
  } else {
    // Caso com grupos de tamanhos mistos
    const partes: string[] = [];
    if (qtdBaseMaisUm > 0) {
      const nomeP = base + 1 === 2 ? 'duplas' : base + 1 === 3 ? 'trios' : `grupos de ${base + 1}`;
      partes.push(`${qtdBaseMaisUm} ${nomeP}`);
    }
    if (qtdBase > 0) {
      const nomeB = base === 2 ? 'duplas' : base === 3 ? 'trios' : `grupos de ${base}`;
      partes.push(`${qtdBase} ${nomeB}`);
    }
    descricao = partes.join(' e ');
  }

  return {
    numGrupos,
    descricao,
    duplas,
    trios,
    quartetos,
    outros: resto > 0 ? `Total: ${totalPresentes} alunos` : '',
    temTrioExtra,
  };
}

/**
 * Motor principal de sorteio de grupos com suporte a regras de negócio
 */
export function sortearGrupos(
  todosAlunos: Aluno[],
  config: ConfiguracaoSorteio
): SorteioResultado {
  const presentes = todosAlunos.filter((a) => a.presente);

  if (presentes.length === 0) {
    return {
      grupos: [],
      alunosNaoAlocados: [],
      dataHora: new Date().toLocaleString('pt-BR'),
    };
  }

  const dist = calcularDistribuicaoGrupos(presentes.length, config);
  const numGrupos = dist.numGrupos;

  const base = Math.floor(presentes.length / numGrupos);
  const resto = presentes.length % numGrupos;

  // Define a capacidade exata de cada grupo para garantir que nenhum aluno fique sozinho
  // Os primeiros 'resto' grupos recebem 'base + 1' (ex: o trio em duplas ímpares)
  const capacidades: number[] = Array.from({ length: numGrupos }, (_, i) =>
    i < resto ? base + 1 : base
  );

  // Inicializa a lista de grupos
  const grupos: Grupo[] = Array.from({ length: numGrupos }, (_, i) => {
    const cap = capacidades[i];
    let nomePadrao = `Grupo ${i + 1}`;
    let destaqueBadge: string | undefined = undefined;

    if (dist.temTrioExtra && cap === 3) {
      nomePadrao = `Grupo ${i + 1} (Trio)`;
      destaqueBadge = 'Trio';
    } else if (cap === 2 && numGrupos > 1 && (dist.duplas > 0)) {
      nomePadrao = `Dupla ${i + 1}`;
    }

    return {
      id: i + 1,
      nome: nomePadrao,
      alunos: [],
      destaque: destaqueBadge,
    };
  });

  let pool = embaralhar([...presentes]);

  // REGRA 1: Isolar pessoas de Itamoji em grupo(s) próprio(s)
  if (config.isolarItamoji) {
    const alunosItamoji = pool.filter((a) => a.cidade.toLowerCase() === 'itamoji');
    pool = pool.filter((a) => a.cidade.toLowerCase() !== 'itamoji');

    if (alunosItamoji.length > 0) {
      let grupoIdx = 0;
      grupos[grupoIdx].nome = 'Grupo Itamoji';
      grupos[grupoIdx].destaque = 'Itamoji';

      for (const itamojense of alunosItamoji) {
        if (grupos[grupoIdx].alunos.length >= capacidades[grupoIdx] && grupoIdx < grupos.length - 1) {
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
      let grupoIdx = grupos.findIndex((g, idx) => g.alunos.length < capacidades[idx]);
      if (grupoIdx === -1) grupoIdx = 0;

      grupos[grupoIdx].nome = 'Grupo das Meninas';
      grupos[grupoIdx].destaque = 'Meninas';

      for (const menina of meninas) {
        if (grupos[grupoIdx].alunos.length >= capacidades[grupoIdx] && grupoIdx < grupos.length - 1) {
          grupoIdx++;
          grupos[grupoIdx].nome = `Grupo das Meninas ${grupoIdx + 1}`;
          grupos[grupoIdx].destaque = 'Meninas';
        }
        grupos[grupoIdx].alunos.push(menina);
      }
    }
  }

  // REGRA 3: Modo Duplas com restrição de gênero
  const eDuplas = base === 2 || (config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 2);

  if (eDuplas && config.regrasDuplas === 'mesmo_genero') {
    const meninos = pool.filter((a) => a.genero === 'menino');
    const meninas = pool.filter((a) => a.genero === 'menina');

    distribuirListaComCapacidades(meninos, grupos, capacidades);
    distribuirListaComCapacidades(meninas, grupos, capacidades);
    pool = [];
  } else if (eDuplas && config.regrasDuplas === 'generos_opostos') {
    const meninos = pool.filter((a) => a.genero === 'menino');
    const meninas = pool.filter((a) => a.genero === 'menina');

    for (let i = 0; i < grupos.length; i++) {
      const g = grupos[i];
      if (g.alunos.length < capacidades[i] && meninos.length > 0) {
        g.alunos.push(meninos.pop()!);
      }
      if (g.alunos.length < capacidades[i] && meninas.length > 0) {
        g.alunos.push(meninas.pop()!);
      }
    }
    pool = [...meninos, ...meninas];
  }

  // REGRA 4: Equilibrar gênero entre os grupos restantes
  if (pool.length > 0 && config.equilibrarGenero && !config.isolarMeninas) {
    const meninas = pool.filter((a) => a.genero === 'menina');
    const meninos = pool.filter((a) => a.genero === 'menino');

    while (meninas.length > 0) {
      const idx = encontrarIndexGrupoComVaga(grupos, capacidades);
      if (idx === -1) break;
      grupos[idx].alunos.push(meninas.pop()!);
    }

    while (meninos.length > 0) {
      const idx = encontrarIndexGrupoComVaga(grupos, capacidades);
      if (idx === -1) break;
      grupos[idx].alunos.push(meninos.pop()!);
    }

    pool = [...meninas, ...meninos];
  } else if (pool.length > 0) {
    distribuirListaComCapacidades(pool, grupos, capacidades);
    pool = [];
  }

  // Se por alguma regra sobraram alunos, distribui nos grupos com menos integrantes
  if (pool.length > 0) {
    for (const sobrou of pool) {
      const ordenados = grupos
        .map((g, idx) => ({ g, idx, count: g.alunos.length }))
        .sort((a, b) => a.count - b.count);
      ordenados[0].g.alunos.push(sobrou);
    }
  }

  const gruposFinais = grupos.filter((g) => g.alunos.length > 0);

  return {
    grupos: gruposFinais,
    alunosNaoAlocados: [],
    dataHora: new Date().toLocaleString('pt-BR'),
  };
}

function encontrarIndexGrupoComVaga(grupos: Grupo[], capacidades: number[]): number {
  let melhorIdx = -1;
  let menorQtd = Infinity;

  for (let i = 0; i < grupos.length; i++) {
    if (grupos[i].alunos.length < capacidades[i]) {
      if (grupos[i].alunos.length < menorQtd) {
        menorQtd = grupos[i].alunos.length;
        melhorIdx = i;
      }
    }
  }

  return melhorIdx;
}

function distribuirListaComCapacidades(
  lista: Aluno[],
  grupos: Grupo[],
  capacidades: number[]
): void {
  for (const aluno of lista) {
    const idx = encontrarIndexGrupoComVaga(grupos, capacidades);
    if (idx !== -1) {
      grupos[idx].alunos.push(aluno);
    } else {
      // Caso todas as capacidades tenham sido preenchidas, adiciona ao menor
      const ordenados = grupos
        .map((g) => ({ g, count: g.alunos.length }))
        .sort((a, b) => a.count - b.count);
      ordenados[0].g.alunos.push(aluno);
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
