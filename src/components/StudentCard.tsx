import React from 'react';
import type { Aluno } from '../types';
import { MapPin, Edit2, Trash2 } from 'lucide-react';

interface StudentCardProps {
  aluno: Aluno;
  onTogglePresenca: (id: string) => void;
  onEdit: (aluno: Aluno) => void;
  onDelete: (id: string) => void;
}

export const StudentCard: React.FC<StudentCardProps> = ({
  aluno,
  onTogglePresenca,
  onEdit,
  onDelete,
}) => {
  const isItamoji = aluno.cidade.toLowerCase() === 'itamoji';
  const isMenina = aluno.genero === 'menina';

  return (
    <div
      onClick={() => onTogglePresenca(aluno.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTogglePresenca(aluno.id);
        }
      }}
      title={aluno.presente ? 'Clique para marcar falta' : 'Clique para marcar presença'}
      className={`group relative flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-all duration-150 select-none cursor-pointer ${
        aluno.presente
          ? 'bg-white dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/70 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:shadow-xs'
          : 'bg-red-50/70 dark:bg-red-950/25 border-red-200/80 dark:border-red-900/40'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0 pr-1">
        {/* Ponto indicador de gênero / presença sutil */}
        <span
          className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
            !aluno.presente
              ? 'bg-red-400 dark:bg-red-500 ring-2 ring-red-200 dark:ring-red-900/50'
              : isMenina
              ? 'bg-pink-400 dark:bg-pink-400'
              : 'bg-sky-400 dark:bg-sky-400'
          }`}
        />

        {/* Nome do aluno */}
        <span
          className={`text-sm font-medium truncate transition-all ${
            aluno.presente
              ? 'text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white'
              : 'line-through decoration-red-500 decoration-2 text-red-600/90 dark:text-red-400'
          }`}
        >
          {aluno.nome}
        </span>

        {/* Tag sutil de Itamoji */}
        {isItamoji && (
          <span
            className={`inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-md font-medium tracking-wide shrink-0 ${
              aluno.presente
                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40'
                : 'bg-red-100/60 text-red-600 dark:bg-red-950/50 dark:text-red-300'
            }`}
          >
            <MapPin className="w-2.5 h-2.5" />
            Itamoji
          </span>
        )}

        {/* Badge quando faltou */}
        {!aluno.presente && (
          <span className="text-[10px] font-semibold text-red-600 dark:text-red-400 bg-red-100/80 dark:bg-red-900/40 px-1.5 py-0.2 rounded shrink-0">
            Falta
          </span>
        )}
      </div>

      {/* Ações discretas no hover */}
      <div
        className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onEdit(aluno)}
          className="p-1 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-700 dark:hover:text-indigo-400 transition-colors"
          title="Editar"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(aluno.id)}
          className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors"
          title="Excluir"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
