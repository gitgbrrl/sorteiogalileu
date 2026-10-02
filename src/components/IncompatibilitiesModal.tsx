import React, { useState } from 'react';
import type { Aluno, ParIncompativel } from '../types';
import {
  X,
  UserX,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';

interface IncompatibilitiesModalProps {
  isOpen: boolean;
  onClose: () => void;
  alunos: Aluno[];
  pares: ParIncompativel[];
  onAtualizarPares: (novosPares: ParIncompativel[]) => void;
}

export const IncompatibilitiesModal: React.FC<IncompatibilitiesModalProps> = ({
  isOpen,
  onClose,
  alunos,
  pares,
  onAtualizarPares,
}) => {
  const [aluno1Id, setAluno1Id] = useState<string>('');
  const [aluno2Id, setAluno2Id] = useState<string>('');
  const [erro, setErro] = useState<string | null>(null);

  if (!isOpen) return null;

  const alunosOrdenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));

  const handleAdicionar = (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);

    if (!aluno1Id || !aluno2Id) {
      setErro('Selecione os dois alunos.');
      return;
    }

    if (aluno1Id === aluno2Id) {
      setErro('Selecione dois alunos diferentes.');
      return;
    }

    // Verificar se já existe
    const jaExiste = pares.some(
      (p) =>
        (p.alunoId1 === aluno1Id && p.alunoId2 === aluno2Id) ||
        (p.alunoId1 === aluno2Id && p.alunoId2 === aluno1Id)
    );

    if (jaExiste) {
      setErro('Essa regra de separação já foi cadastrada.');
      return;
    }

    const novoPar: ParIncompativel = {
      id: `par-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      alunoId1: aluno1Id,
      alunoId2: aluno2Id,
    };

    onAtualizarPares([...pares, novoPar]);
    setAluno1Id('');
    setAluno2Id('');
    setErro(null);
  };

  const handleRemover = (id: string) => {
    onAtualizarPares(pares.filter((p) => p.id !== id));
  };

  const handleLimparTodos = () => {
    if (confirm('Deseja remover todas as regras de separação de alunos?')) {
      onAtualizarPares([]);
    }
  };

  const encontrarAluno = (id: string) => alunos.find((a) => a.id === id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-100 dark:bg-red-950/60 rounded-2xl text-red-600 dark:text-red-400">
              <UserX className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg sm:text-xl text-slate-800 dark:text-slate-100">
                Separar Alunos (Não sentar juntos)
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Eles nunca serão sorteados para o mesmo grupo ou dupla.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Formulário para Adicionar Nova Regra */}
          <form
            onSubmit={handleAdicionar}
            className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 space-y-3.5"
          >
            <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-red-500" />
              Adicionar Nova Incompatibilidade
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Primeiro Aluno:
                </label>
                <select
                  value={aluno1Id}
                  onChange={(e) => {
                    setAluno1Id(e.target.value);
                    setErro(null);
                  }}
                  className="w-full text-sm py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="">Selecione um aluno...</option>
                  {alunosOrdenados.map((a) => (
                    <option key={a.id} value={a.id} disabled={a.id === aluno2Id}>
                      {a.nome} {!a.presente ? '(Faltou)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Não pode cair com:
                </label>
                <select
                  value={aluno2Id}
                  onChange={(e) => {
                    setAluno2Id(e.target.value);
                    setErro(null);
                  }}
                  className="w-full text-sm py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="">Selecione outro aluno...</option>
                  {alunosOrdenados.map((a) => (
                    <option key={a.id} value={a.id} disabled={a.id === aluno1Id}>
                      {a.nome} {!a.presente ? '(Faltou)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {erro && (
              <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 p-2.5 rounded-xl border border-red-200 dark:border-red-900/40">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{erro}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!aluno1Id || !aluno2Id}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm shadow-red-600/20"
            >
              <Plus className="w-4 h-4" />
              Bloquear estes dois alunos juntos
            </button>
          </form>

          {/* Lista de Regras Cadastradas */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <span>Regras Ativas ({pares.length})</span>
                {pares.length > 0 && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                )}
              </div>

              {pares.length > 0 && (
                <button
                  type="button"
                  onClick={handleLimparTodos}
                  className="text-xs text-red-600 dark:text-red-400 hover:underline font-semibold cursor-pointer"
                >
                  Remover todas as regras
                </button>
              )}
            </div>

            {pares.length === 0 ? (
              <div className="text-center py-8 px-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 text-xs sm:text-sm">
                Nenhuma restrição cadastrada. Todos os alunos podem ser sorteados livremente juntos.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {pares.map((par) => {
                  const a1 = encontrarAluno(par.alunoId1);
                  const a2 = encontrarAluno(par.alunoId2);

                  const a1Nome = a1?.nome || 'Aluno removido';
                  const a2Nome = a2?.nome || 'Aluno removido';

                  const algumAusente = (a1 && !a1.presente) || (a2 && !a2.presente);

                  return (
                    <div
                      key={par.id}
                      className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl border border-red-200/80 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/20"
                    >
                      <div className="flex items-center gap-2 sm:gap-3 text-sm font-bold text-slate-800 dark:text-slate-100 min-w-0">
                        <span className="truncate bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-2xs">
                          {a1Nome}
                        </span>

                        <span className="text-red-500 text-xs font-black shrink-0 px-1 py-0.5 rounded bg-red-100 dark:bg-red-900/60">
                          NÃO FICA COM
                        </span>

                        <span className="truncate bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-2xs">
                          {a2Nome}
                        </span>

                        {algumAusente && (
                          <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/70 px-2 py-0.5 rounded-md shrink-0">
                            (1 ausente hoje)
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemover(par.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors cursor-pointer shrink-0 ml-2"
                        title="Remover regra"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Rodapé com botão de fechar */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
};
