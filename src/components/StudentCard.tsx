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
      className={`group relative flex items-center justify-between px-4 py-3 rounded-2xl border transition-all duration-150 select-none cursor-pointer ${
        aluno.presente
          ? 'bg-white dark:bg-slate-800 border-slate-200/90 dark:border-slate-700/80 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-sm'
          : 'bg-red-50/80 dark:bg-red-950/30 border-red-300/90 dark:border-red-900/50'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 pr-1">
        {/* Ponto indicador de gênero / presença */}
        <span
          className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
            !aluno.presente
              ? 'bg-red-500 ring-2 ring-red-200 dark:ring-red-900/60'
              : isMenina
              ? 'bg-pink-500 dark:bg-pink-400'
              : 'bg-sky-500 dark:bg-sky-400'
          }`}
        />

        {/* Nome do aluno */}
        <span
          className={`text-base font-semibold truncate transition-all ${
            aluno.presente
              ? 'text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
              : 'line-through decoration-red-500 decoration-2 text-red-600/90 dark:text-red-400'
          }`}
        >
          {aluno.nome}
        </span>

        {/* Tag de Itamoji */}
        {isItamoji && (
          <span
            className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md font-semibold tracking-wide shrink-0 ${
              aluno.presente
                ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800/50'
                : 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
            }`}
          >
            <MapPin className="w-3 h-3" />
            Itamoji
          </span>
        )}

        {/* Badge quando faltou */}
        {!aluno.presente && (
          <span className="text-xs font-bold text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/50 px-2 py-0.5 rounded-md shrink-0">
            Falta
          </span>
        )}
      </div>

      {/* Ações discretas no hover */}
      <div
        className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onEdit(aluno)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-700 dark:hover:text-indigo-400 transition-colors cursor-pointer"
          title="Editar"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(aluno.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors cursor-pointer"
          title="Excluir"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
