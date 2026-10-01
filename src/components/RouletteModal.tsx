import React, { useState, useEffect, useRef } from 'react';
import type { Aluno, Grupo, OrdemRoleta } from '../types';
import { RouletteWheel } from './RouletteWheel';
import confetti from 'canvas-confetti';
import { audioManager } from '../utils/audio';
import {
  X,
  Play,
  FastForward,
  CheckCircle2,
  Users,
  Sparkles,
  Pause,
  Award,
  Layers,
} from 'lucide-react';
import type { PassoRoleta } from '../utils/sorter';

interface RouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  passos: PassoRoleta[];
  gruposIniciais: Grupo[];
  ordemRoleta: OrdemRoleta;
  onFinalizarSorteio: (gruposCompletos: Grupo[]) => void;
}

export const RouletteModal: React.FC<RouletteModalProps> = ({
  isOpen,
  onClose,
  passos,
  gruposIniciais,
  ordemRoleta,
  onFinalizarSorteio,
}) => {
  // Estado dos grupos em construção visual
  const [gruposAtuais, setGruposAtuais] = useState<Grupo[]>([]);
  const [indicePassoAtual, setIndicePassoAtual] = useState(0);
  const [girando, setGirando] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [ultimoSorteado, setUltimoSorteado] = useState<{
    aluno: Aluno;
    grupoNome: string;
    grupoId: number;
  } | null>(null);

  // Pool de alunos ainda não sorteados para exibir na roleta
  const [alunosRestantes, setAlunosRestantes] = useState<Aluno[]>([]);

  const autoPlayRef = useRef(false);
  autoPlayRef.current = autoPlay;

  // Inicializa o estado quando o modal abre
  useEffect(() => {
    if (isOpen) {
      // Cria cópia vazia dos grupos para preencher gradualmente
      const gruposVazios = gruposIniciais.map((g) => ({
        ...g,
        alunos: [],
      }));
      setGruposAtuais(gruposVazios);
      setIndicePassoAtual(0);
      setGirando(false);
      setAutoPlay(false);
      setUltimoSorteado(null);

      // Alunos que ainda vão ser sorteados
      const listaAlunos = passos.map((p) => p.aluno);
      setAlunosRestantes(listaAlunos);
    }
  }, [isOpen, passos, gruposIniciais]);

  if (!isOpen) return null;

  const passoAtual = passos[indicePassoAtual];
  const finalizado = indicePassoAtual >= passos.length;

  // Iniciar giro para o próximo aluno
  const dispararGiro = () => {
    if (girando || finalizado) return;
    setGirando(true);
  };

  // Quando o ponteiro da roleta para
  const handleGiroCompleto = () => {
    setGirando(false);
    if (!passoAtual) return;

    // Toca som festivo e solta confetti suave
    audioManager.playWin();
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
    });

    // Atualiza o último sorteado
    setUltimoSorteado({
      aluno: passoAtual.aluno,
      grupoNome: passoAtual.grupoNome,
      grupoId: passoAtual.grupoId,
    });

    // Insere o aluno no grupo correspondente
    const novosGrupos = gruposAtuais.map((g) => {
      if (g.id === passoAtual.grupoId) {
        return {
          ...g,
          alunos: [...g.alunos, passoAtual.aluno],
        };
      }
      return g;
    });
    setGruposAtuais(novosGrupos);

    // Remove aluno da roleta
    setAlunosRestantes((prev) => prev.filter((a) => a.id !== passoAtual.aluno.id));

    const proximoIndice = indicePassoAtual + 1;
    setIndicePassoAtual(proximoIndice);

    // Se completou todos os alunos
    if (proximoIndice >= passos.length) {
      setAutoPlay(false);
      onFinalizarSorteio(novosGrupos);
      // Grande celebração de confetti
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
      });
      return;
    }

    // Se estiver no modo automático, agenda o próximo giro
    if (autoPlayRef.current) {
      setTimeout(() => {
        if (autoPlayRef.current) {
          setGirando(true);
        }
      }, 1200);
    }
  };

  // Preencher todos imediatamente (pular animação)
  const handlePreencherTudo = () => {
    setAutoPlay(false);
    setGirando(false);

    // Reconstrói grupos completos a partir de todos os passos
    const gruposCompletos = gruposIniciais.map((g) => ({
      ...g,
      alunos: [] as Aluno[],
    }));

    for (const passo of passos) {
      const g = gruposCompletos.find((item) => item.id === passo.grupoId);
      if (g) {
        g.alunos.push(passo.aluno);
      }
    }

    setGruposAtuais(gruposCompletos);
    setIndicePassoAtual(passos.length);
    setAlunosRestantes([]);
    setUltimoSorteado(null);
    onFinalizarSorteio(gruposCompletos);

    confetti({
      particleCount: 120,
      spread: 80,
    });
  };

  const alternarAutoPlay = () => {
    if (autoPlay) {
      setAutoPlay(false);
    } else {
      setAutoPlay(true);
      if (!girando && !finalizado) {
        setGirando(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-6xl max-h-[94vh] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Cabeçalho do Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg sm:text-xl text-slate-800 dark:text-slate-100">
                Roleta de Grupos Galileu
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <Layers className="w-3 h-3 text-indigo-500" />
                  {ordemRoleta === 'grupo_a_grupo'
                    ? 'Modo: Preenchendo Grupo por Grupo'
                    : 'Modo: Rodízio (1 de cada grupo por vez)'}
                </span>
                <span>•</span>
                <span>{passos.length - indicePassoAtual} alunos restantes</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corpo principal: Roleta e Tabela de Grupos ao lado */}
        <div className="flex-1 p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Coluna da Roleta e Controles (5 colunas) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-between bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
            {/* Status do Sorteio */}
            <div className="w-full text-center mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
                Progresso: {indicePassoAtual} de {passos.length} alunos
              </div>

              {ultimoSorteado && (
                <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-xl animate-in zoom-in-95">
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    Sorteado para o <strong>{ultimoSorteado.grupoNome}</strong>:
                  </div>
                  <div className="text-base font-bold text-emerald-800 dark:text-emerald-200 flex items-center justify-center gap-2 mt-0.5">
                    <Award className="w-4 h-4 text-emerald-600" />
                    {ultimoSorteado.aluno.nome}
                  </div>
                </div>
              )}
            </div>

            {/* A Roleta Canvas */}
            <div className="py-2">
              <RouletteWheel
                alunos={alunosRestantes}
                alunoAlvo={passoAtual?.aluno || null}
                girando={girando}
                onGiroCompleto={handleGiroCompleto}
                tamanho={320}
              />
            </div>

            {/* Painel de Controles */}
            <div className="w-full space-y-2.5 mt-4">
              {!finalizado ? (
                <>
                  <button
                    type="button"
                    onClick={dispararGiro}
                    disabled={girando}
                    className="w-full py-3.5 px-5 rounded-xl font-bold text-sm sm:text-base text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    {girando ? 'Girando Roleta...' : `Girar para ${passoAtual?.grupoNome}`}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={alternarAutoPlay}
                      className={`py-2 px-3 rounded-xl font-semibold text-xs border flex items-center justify-center gap-1.5 transition-all ${
                        autoPlay
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {autoPlay ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          Pausar Automático
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          Girar Automático
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handlePreencherTudo}
                      className="py-2 px-3 rounded-xl font-semibold text-xs border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-all"
                      title="Pular animação e ver grupos completos"
                    >
                      <FastForward className="w-3.5 h-3.5" />
                      Preencher Tudo
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-2 text-center">
                  <div className="p-3 bg-emerald-100/80 dark:bg-emerald-950/60 rounded-xl text-emerald-800 dark:text-emerald-200 font-bold text-sm flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Todos os alunos foram sorteados!
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3 px-5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
                  >
                    Ver Tabela Final
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Coluna da Tabela de Grupos em Tempo Real (7 colunas) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Tabela de Grupos em Construção
              </h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {gruposAtuais.length} Grupos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[520px] overflow-y-auto pr-1">
              {gruposAtuais.map((grupo) => {
                const isGrupoAtual = passoAtual?.grupoId === grupo.id;

                return (
                  <div
                    key={grupo.id}
                    className={`p-4 rounded-2xl border transition-all duration-200 bg-white dark:bg-slate-800/80 ${
                      isGrupoAtual && !finalizado
                        ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                        : 'border-slate-200/80 dark:border-slate-700/80'
                    }`}
                  >
                    <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100 dark:border-slate-700/60">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-800 dark:text-slate-100">
                          {grupo.nome}
                        </span>
                        {grupo.destaque && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                            {grupo.destaque}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {grupo.alunos.length} {grupo.alunos.length === 1 ? 'aluno' : 'alunos'}
                      </span>
                    </div>

                    {/* Lista de Alunos já sorteados neste grupo */}
                    <div className="space-y-1.5 min-h-[90px]">
                      {grupo.alunos.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-xs text-slate-400 italic py-4">
                          Aguardando sorteio...
                        </div>
                      ) : (
                        grupo.alunos.map((aluno, i) => {
                          const eRecemChegado = ultimoSorteado?.aluno.id === aluno.id;

                          return (
                            <div
                              key={aluno.id}
                              className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                eRecemChegado
                                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 font-bold scale-[1.02]'
                                  : 'bg-slate-50 dark:bg-slate-700/40 text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate">
                                <span className="text-[10px] text-slate-400 font-mono">
                                  #{i + 1}
                                </span>
                                <span className="truncate">{aluno.nome}</span>
                              </div>
                              <span className="text-[10px] text-slate-400 capitalize flex-shrink-0">
                                {aluno.cidade === 'Itamoji' ? 'Itamoji' : (aluno.genero === 'menina' ? 'F' : 'M')}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
