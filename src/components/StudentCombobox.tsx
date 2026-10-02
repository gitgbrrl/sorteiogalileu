import React, { useState, useRef, useEffect } from 'react';
import type { Aluno } from '../types';
import { Search, ChevronDown, Check, X, MapPin } from 'lucide-react';

interface StudentComboboxProps {
  alunos: Aluno[];
  alunoSelecionadoId: string;
  onSelecionar: (id: string) => void;
  desabilitarId?: string;
  placeholder?: string;
  label?: string;
}

export const StudentCombobox: React.FC<StudentComboboxProps> = ({
  alunos,
  alunoSelecionadoId,
  onSelecionar,
  desabilitarId,
  placeholder = 'Selecione ou busque um aluno...',
  label,
}) => {
  const [aberto, setAberto] = useState(false);
  const [termoBusca, setTermoBusca] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputBuscaRef = useRef<HTMLInputElement | null>(null);

  const alunoSelecionado = alunos.find((a) => a.id === alunoSelecionadoId);

  // Fecha ao clicar fora
  useEffect(() => {
    const handleClickFora = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setAberto(false);
      }
    };

    if (aberto) {
      document.addEventListener('mousedown', handleClickFora);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickFora);
    };
  }, [aberto]);

  // Foca no input quando abre
  useEffect(() => {
    if (aberto) {
      setTimeout(() => {
        inputBuscaRef.current?.focus();
      }, 50);
    } else {
      setTermoBusca('');
    }
  }, [aberto]);

  // Alunos filtrados pela busca
  const alunosFiltrados = alunos
    .filter((a) => {
      if (!termoBusca.trim()) return true;
      const t = termoBusca.toLowerCase();
      return (
        a.nome.toLowerCase().includes(t) ||
        a.cidade.toLowerCase().includes(t)
      );
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));

  const handleSelecionar = (id: string) => {
    onSelecionar(id);
    setAberto(false);
  };

  const handleLimpar = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelecionar('');
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}

      {/* Botão Gatilho da Combobox */}
      <button
        type="button"
        onClick={() => setAberto((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border text-sm transition-all cursor-pointer text-left ${
          aberto
            ? 'border-indigo-500 ring-3 ring-indigo-500/20 bg-white dark:bg-slate-800'
            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
        }`}
      >
        <div className="flex items-center gap-2.5 truncate min-w-0">
          {alunoSelecionado ? (
            <>
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  !alunoSelecionado.presente
                    ? 'bg-red-500'
                    : alunoSelecionado.genero === 'menina'
                    ? 'bg-pink-500'
                    : 'bg-sky-500'
                }`}
              />
              <span className="font-bold text-slate-800 dark:text-slate-100 truncate">
                {alunoSelecionado.nome}
              </span>
              {alunoSelecionado.cidade.toLowerCase() === 'itamoji' && (
                <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 shrink-0">
                  Itamoji
                </span>
              )}
              {!alunoSelecionado.presente && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 shrink-0">
                  Falta
                </span>
              )}
            </>
          ) : (
            <span className="text-slate-400 dark:text-slate-500 flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400" />
              <span>{placeholder}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-1">
          {alunoSelecionado && (
            <span
              role="button"
              tabIndex={0}
              onClick={handleLimpar}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title="Limpar seleção"
            >
              <X className="w-3.5 h-3.5" />
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              aberto ? 'rotate-180 text-indigo-500' : ''
            }`}
          />
        </div>
      </button>

      {/* Menu Suspenso da Combobox */}
      {aberto && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Campo de Busca Rápida */}
          <div className="p-2 border-b border-slate-100 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={inputBuscaRef}
                type="text"
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                placeholder="Digitar nome do aluno..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setAberto(false);
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const primeiroValido = alunosFiltrados.find(
                      (a) => a.id !== desabilitarId
                    );
                    if (primeiroValido) {
                      handleSelecionar(primeiroValido.id);
                    }
                  }
                }}
              />
              {termoBusca && (
                <button
                  type="button"
                  onClick={() => setTermoBusca('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Lista Rolável de Alunos */}
          <div className="max-h-56 overflow-y-auto p-1.5 space-y-0.5 scrollbar-minimal">
            {alunosFiltrados.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
                Nenhum aluno encontrado para "{termoBusca}"
              </div>
            ) : (
              alunosFiltrados.map((aluno) => {
                const isSelected = aluno.id === alunoSelecionadoId;
                const isDesabilitado = aluno.id === desabilitarId;
                const isMenina = aluno.genero === 'menina';
                const isItamoji = aluno.cidade.toLowerCase() === 'itamoji';

                return (
                  <button
                    key={aluno.id}
                    type="button"
                    disabled={isDesabilitado}
                    onClick={() => handleSelecionar(aluno.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all text-left ${
                      isDesabilitado
                        ? 'opacity-40 cursor-not-allowed bg-slate-50 dark:bg-slate-800/40 text-slate-400'
                        : isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-700/60 text-slate-800 dark:text-slate-100 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 truncate">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          !aluno.presente
                            ? 'bg-red-400'
                            : isMenina
                            ? 'bg-pink-400'
                            : 'bg-sky-400'
                        }`}
                      />
                      <span className="truncate">{aluno.nome}</span>

                      {isItamoji && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.2 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 shrink-0">
                          <MapPin className="w-2.5 h-2.5" />
                          Itamoji
                        </span>
                      )}

                      {!aluno.presente && (
                        <span className="text-[10px] font-semibold text-red-500 dark:text-red-400 bg-red-100/60 dark:bg-red-950/60 px-1.5 py-0.2 rounded shrink-0">
                          Faltou
                        </span>
                      )}
                    </div>

                    <div className="shrink-0 ml-2">
                      {isSelected && (
                        <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      )}
                      {isDesabilitado && (
                        <span className="text-[10px] text-slate-400 italic">
                          (Já escolhido)
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
