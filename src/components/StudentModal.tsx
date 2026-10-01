import React, { useState, useEffect } from 'react';
import type { Aluno, Genero } from '../types';
import { X, UserPlus, Check } from 'lucide-react';

interface StudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (alunoData: Omit<Aluno, 'id'>, id?: string) => void;
  alunoParaEditar?: Aluno | null;
}

export const StudentModal: React.FC<StudentModalProps> = ({
  isOpen,
  onClose,
  onSave,
  alunoParaEditar,
}) => {
  const [nome, setNome] = useState('');
  const [genero, setGenero] = useState<Genero>('menino');
  const [eItamoji, setEItamoji] = useState(false);
  const [outraCidade, setOutraCidade] = useState('');

  useEffect(() => {
    if (alunoParaEditar) {
      setNome(alunoParaEditar.nome);
      setGenero(alunoParaEditar.genero);
      const isItamoji = alunoParaEditar.cidade.toLowerCase() === 'itamoji';
      setEItamoji(isItamoji);
      setOutraCidade(isItamoji ? '' : (alunoParaEditar.cidade === 'Local' ? '' : alunoParaEditar.cidade));
    } else {
      setNome('');
      setGenero('menino');
      setEItamoji(false);
      setOutraCidade('');
    }
  }, [alunoParaEditar, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;

    let cidadeFinal = 'Local';
    if (eItamoji) {
      cidadeFinal = 'Itamoji';
    } else if (outraCidade.trim()) {
      cidadeFinal = outraCidade.trim();
    }

    onSave(
      {
        nome: nome.trim(),
        genero,
        cidade: cidadeFinal,
        presente: alunoParaEditar ? alunoParaEditar.presente : true,
      },
      alunoParaEditar ? alunoParaEditar.id : undefined
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
              {alunoParaEditar ? 'Editar Aluno' : 'Adicionar Novo Aluno'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Nome do Aluno
            </label>
            <input
              type="text"
              required
              autoFocus
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: João da Silva"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Gênero
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setGenero('menino')}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 transition-all ${
                  genero === 'menino'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span>👦 Menino</span>
              </button>
              <button
                type="button"
                onClick={() => setGenero('menina')}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 transition-all ${
                  genero === 'menina'
                    ? 'border-pink-500 bg-pink-50 dark:bg-pink-950/50 text-pink-700 dark:text-pink-300 ring-2 ring-pink-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span>👧 Menina</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Origem / Cidade
            </label>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={eItamoji}
                  onChange={(e) => setEItamoji(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-600"
                />
                <div>
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Mora em Itamoji
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Útil para a regra de reunir alunos de Itamoji no mesmo grupo
                  </p>
                </div>
              </label>

              {!eItamoji && (
                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700">
                  <input
                    type="text"
                    value={outraCidade}
                    onChange={(e) => setOutraCidade(e.target.value)}
                    placeholder="Outra cidade (ou deixe em branco para Local)"
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-600/30 transition-colors"
            >
              <Check className="w-4 h-4" />
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
