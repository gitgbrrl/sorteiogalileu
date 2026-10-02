import React, { useState, useEffect, useRef } from 'react';
import type { Aluno, Grupo, OrdemRoleta, VelocidadeRoleta } from '../types';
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
  Gauge,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import type { PassoRoleta } from '../utils/sorter';
import { obterCorGrupo } from '../utils/groupColors';

interface RouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  passos: PassoRoleta[];
  gruposIniciais: Grupo[];
  ordemRoleta: OrdemRoleta;
  velocidadeRoleta?: VelocidadeRoleta;
  onFinalizarSorteio: (gruposCompletos: Grupo[]) => void;
}

export const RouletteModal: React.FC<RouletteModalProps> = ({
  isOpen,
  onClose,
  passos,
  gruposIniciais,
  ordemRoleta,
  velocidadeRoleta = 'normal',
  onFinalizarSorteio,
}) => {
  const [gruposAtuais, setGruposAtuais] = useState<Grupo[]>([]);
  const [indicePassoAtual, setIndicePassoAtual] = useState(0);
  const [girando, setGirando] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isTelaCheia, setIsTelaCheia] = useState(false);
  const [ultimoSorteado, setUltimoSorteado] = useState<{
    aluno: Aluno;
    grupoNome: string;
    grupoId: number;
  } | null>(null);

  const [alunosRestantes, setAlunosRestantes] = useState<Aluno[]>([]);

  const modalContainerRef = useRef<HTMLDivElement | null>(null);
  const autoPlayRef = useRef(false);
  autoPlayRef.current = autoPlay;

  const [alturaJanela, setAlturaJanela] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  useEffect(() => {
    const handleResize = () => setAlturaJanela(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sincronizar estado de fullscreen caso o usuário aperte ESC pelo navegador
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsTelaCheia(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      const gruposVazios = gruposIniciais.map((g) => ({
        ...g,
        alunos: [] as Aluno[],
      }));
      setGruposAtuais(gruposVazios);
      setIndicePassoAtual(0);
      setGirando(false);
      setAutoPlay(false);
      setUltimoSorteado(null);

      const listaAlunos = passos.map((p) => p.aluno);
      setAlunosRestantes(listaAlunos);
    }
  }, [isOpen, passos, gruposIniciais]);

  if (!isOpen) return null;

  const passoAtual = passos[indicePassoAtual];
  const finalizado = indicePassoAtual >= passos.length;

  const toggleTelaCheia = async () => {
    try {
      if (!document.fullscreenElement) {
        if (modalContainerRef.current?.requestFullscreen) {
          await modalContainerRef.current.requestFullscreen();
        }
        setIsTelaCheia(true);
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
        setIsTelaCheia(false);
      }
    } catch {
      // Fallback CSS se requestFullscreen for restrito
      setIsTelaCheia((prev) => !prev);
    }
  };

  const dispararGiro = () => {
    if (girando || finalizado) return;
    setGirando(true);
  };

  const handleGiroCompleto = () => {
    setGirando(false);
    if (!passoAtual) return;

    audioManager.playWin();
    confetti({
      particleCount: isTelaCheia ? 70 : 45,
      spread: 70,
      origin: { y: 0.6 },
    });

    setUltimoSorteado({
      aluno: passoAtual.aluno,
      grupoNome: passoAtual.grupoNome,
      grupoId: passoAtual.grupoId,
    });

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

    setAlunosRestantes((prev) => prev.filter((a) => a.id !== passoAtual.aluno.id));

    const proximoIndice = indicePassoAtual + 1;
    setIndicePassoAtual(proximoIndice);

    if (proximoIndice >= passos.length) {
      setAutoPlay(false);
      onFinalizarSorteio(novosGrupos);
      confetti({
        particleCount: isTelaCheia ? 220 : 150,
        spread: 100,
        origin: { y: 0.5 },
      });
      return;
    }

    if (autoPlayRef.current) {
      const delay = velocidadeRoleta === 'rapida' ? 650 : velocidadeRoleta === 'lenta' ? 1800 : 1100;
      setTimeout(() => {
        if (autoPlayRef.current) {
          setGirando(true);
        }
      }, delay);
    }
  };

  const handlePreencherTudo = () => {
    setAutoPlay(false);
    setGirando(false);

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
      particleCount: 150,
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

  // Cálculo do tamanho da roleta: muito maior no modo tela cheia para projetor
  const tamanhoRoleta = isTelaCheia
    ? alturaJanela < 720
      ? 430
      : alturaJanela < 840
      ? 510
      : 570
    : 350;

  return (
    <div
      ref={modalContainerRef}
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-200 ${
        isTelaCheia
          ? 'p-0 bg-white dark:bg-slate-900 w-screen h-screen'
          : 'p-3 sm:p-5 bg-slate-950/80 backdrop-blur-sm overflow-y-auto'
      }`}
    >
      <div
        className={`bg-white dark:bg-slate-900 flex flex-col overflow-hidden transition-all duration-200 ${
          isTelaCheia
            ? 'w-full h-full rounded-none border-0 shadow-none'
            : 'w-full max-w-6xl max-h-[94vh] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95'
        }`}
      >
        {/* Cabeçalho do Modal */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-950/60 rounded-xl text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg sm:text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
                Roleta de Grupos Galileu
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Layers className="w-3.5 h-3.5 text-indigo-500" />
                  {ordemRoleta === 'grupo_a_grupo'
                    ? 'Modo: Grupo por Grupo'
                    : 'Modo: Rodízio (1 de cada)'}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 capitalize font-medium">
                  <Gauge className="w-3.5 h-3.5 text-amber-500" />
                  {velocidadeRoleta}
                </span>
                <span>•</span>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {passos.length - indicePassoAtual} restantes
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Botão de Tela Cheia / Projetor */}
            <button
              type="button"
              onClick={toggleTelaCheia}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isTelaCheia
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/60 hover:bg-indigo-100'
              }`}
              title={isTelaCheia ? 'Sair do Modo Tela Cheia' : 'Expandir para Tela Cheia (Projetor)'}
            >
              {isTelaCheia ? (
                <>
                  <Minimize2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  <span>Sair da Tela Cheia</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  <span>Tela Cheia (Projetor)</span>
                </>
              )}
            </button>

            {/* Fechar */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Fechar"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Corpo principal: Roleta e Tabela de Grupos ao lado */}
        <div
          className={`flex-1 overflow-y-auto grid grid-cols-1 ${
            isTelaCheia
              ? 'lg:grid-cols-12 gap-6 p-6 sm:p-8'
              : 'lg:grid-cols-12 gap-6 p-5 sm:p-6'
          }`}
        >
          {/* Coluna da Roleta e Controles */}
          <div
            className={`${
              isTelaCheia ? 'lg:col-span-5 xl:col-span-4' : 'lg:col-span-5'
            } flex flex-col items-center justify-between bg-slate-50 dark:bg-slate-800/40 p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/60`}
          >
            {/* Status do Sorteio e Aluno Sorteado */}
            <div className="w-full text-center mb-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/70 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-200 text-xs sm:text-sm font-bold">
                Progresso: {indicePassoAtual} de {passos.length} alunos
              </div>

              {ultimoSorteado && (
                <div
                  className={`mt-3 p-3 sm:p-4 rounded-2xl border animate-in zoom-in-95 shadow-sm ${
                    obterCorGrupo(ultimoSorteado.grupoId).headerBg
                  } ${obterCorGrupo(ultimoSorteado.grupoId).border}`}
                >
                  <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Sorteado para o{' '}
                    <strong className={obterCorGrupo(ultimoSorteado.grupoId).textAccent}>
                      {ultimoSorteado.grupoNome}
                    </strong>
                    :
                  </div>
                  <div
                    className={`font-black text-slate-900 dark:text-white flex items-center justify-center gap-2 mt-1 ${
                      isTelaCheia ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                    }`}
                  >
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 shrink-0" />
                    <span>{ultimoSorteado.aluno.nome}</span>
                  </div>
                </div>
              )}
            </div>

            {/* A Roleta Canvas Ampliada */}
            <div className="py-3 flex items-center justify-center">
              <RouletteWheel
                alunos={alunosRestantes}
                alunoAlvo={passoAtual?.aluno || null}
                girando={girando}
                onGiroCompleto={handleGiroCompleto}
                tamanho={tamanhoRoleta}
                velocidade={velocidadeRoleta}
              />
            </div>

            {/* Painel de Controles */}
            <div className="w-full space-y-3 mt-3">
              {!finalizado ? (
                <>
                  <button
                    type="button"
                    onClick={dispararGiro}
                    disabled={girando}
                    className={`w-full py-3.5 sm:py-4 px-5 rounded-2xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98] ${
                      isTelaCheia ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                    }`}
                  >
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                    {girando ? 'Girando Roleta...' : `Girar para ${passoAtual?.grupoNome}`}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={alternarAutoPlay}
                      className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        autoPlay
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 ring-2 ring-amber-500/30'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {autoPlay ? (
                        <>
                          <Pause className="w-4 h-4 text-amber-600" />
                          Pausar Automático
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Girar Automático
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handlePreencherTudo}
                      className="py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      title="Pular animação e ver grupos completos"
                    >
                      <FastForward className="w-4 h-4" />
                      Preencher Tudo
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-2.5 text-center">
                  <div className="p-3.5 bg-emerald-100/90 dark:bg-emerald-950/70 rounded-2xl text-emerald-900 dark:text-emerald-100 font-bold text-sm sm:text-base flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Todos os alunos foram sorteados!
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3.5 px-5 rounded-2xl font-bold text-base text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer active:scale-[0.98]"
                  >
                    Ver Tabela Final dos Grupos
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Coluna da Tabela de Grupos em Tempo Real com Cores Vibrantes */}
          <div
            className={`${
              isTelaCheia ? 'lg:col-span-7 xl:col-span-8' : 'lg:col-span-7'
            } flex flex-col`}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <h4 className="font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Tabela de Grupos em Construção
              </h4>
              <span className="text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {gruposAtuais.length} Grupos
              </span>
            </div>

            {/* Grid dos Cards dos Grupos */}
            <div
              className={`grid gap-3.5 overflow-y-auto pr-1 ${
                isTelaCheia
                  ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 max-h-[calc(100vh-140px)]'
                  : 'grid-cols-1 sm:grid-cols-2 max-h-[530px]'
              }`}
            >
              {gruposAtuais.map((grupo) => {
                const cor = obterCorGrupo(grupo.id);
                const isGrupoAtual = passoAtual?.grupoId === grupo.id;

                return (
                  <div
                    key={grupo.id}
                    className={`rounded-2xl border-2 transition-all duration-200 bg-white dark:bg-slate-800 overflow-hidden shadow-xs ${
                      isGrupoAtual && !finalizado
                        ? cor.borderFocus
                        : `${cor.border} hover:shadow-md`
                    }`}
                  >
                    {/* Topo colorido do grupo */}
                    <div className={`px-3.5 py-2.5 flex items-center justify-between ${cor.headerBg}`}>
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`px-2.5 py-0.5 rounded-lg text-xs sm:text-sm font-bold shadow-xs ${cor.badge}`}>
                          {grupo.nome}
                        </span>
                        {grupo.destaque && (
                          <span className="text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 shadow-xs">
                            {grupo.destaque}
                          </span>
                        )}
                      </div>

                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cor.pillBg}`}>
                        {grupo.alunos.length} {grupo.alunos.length === 1 ? 'aluno' : 'alunos'}
                      </span>
                    </div>

                    {/* Lista dos Alunos */}
                    <div className="p-3 space-y-1.5 min-h-[105px]">
                      {grupo.alunos.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-xs sm:text-sm text-slate-400 italic py-6">
                          Aguardando sorteio...
                        </div>
                      ) : (
                        grupo.alunos.map((aluno, i) => {
                          const eRecemChegado = ultimoSorteado?.aluno.id === aluno.id;

                          return (
                            <div
                              key={aluno.id}
                              className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                                eRecemChegado
                                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500 scale-[1.02] shadow-sm'
                                  : 'bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-slate-100 hover:bg-slate-100'
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate">
                                <span className="text-xs text-slate-400 font-mono w-4">
                                  #{i + 1}
                                </span>
                                <span className="truncate">{aluno.nome}</span>
                              </div>
                              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 capitalize shrink-0 ml-1">
                                {aluno.cidade === 'Itamoji'
                                  ? 'Itamoji'
                                  : aluno.genero === 'menina'
                                  ? 'F'
                                  : 'M'}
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
