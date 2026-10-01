import React from 'react';
import type { Aluno } from '../types';
import { User, MapPin, Edit2, Trash2, CheckCircle2, XCircle } from 'lucide-react';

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
      className={`group relative flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 select-none shadow-xs ${
        aluno.presente
          ? 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md cursor-pointer'
          : 'bg-red-50/60 dark:bg-red-950/20 border-red-200 dark:border-red-900/50 opacity-75 hover:opacity-100 cursor-pointer'
      }`}
      onClick={() => onTogglePresenca(aluno.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTogglePresenca(aluno.id);
        }
      }}
      title={aluno.presente ? 'Clique para marcar como ausente (falta)' : 'Clique para marcar como presente'}
    >
      <div className="flex items-center gap-3 min-w-0 pr-2">
        {/* Status Indicator Icon */}
        <div className="flex-shrink-0">
          {aluno.presente ? (
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-xs">
              <XCircle className="w-4 h-4" />
            </div>
          )}
        </div>

        {/* Student Name & Characteristics */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`font-semibold text-sm sm:text-base truncate ${
                aluno.presente
                  ? 'text-slate-800 dark:text-slate-100'
                  : 'line-through decoration-red-500 decoration-[2.5px] text-red-600 dark:text-red-400 font-medium'
              }`}
            >
              {aluno.nome}
            </span>
            {!aluno.presente && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-900/60 dark:text-red-300">
                Faltou
              </span>
            )}
          </div>

          <div className="flex items-center flex-wrap gap-1.5 mt-1">
            {/* Gender Badge */}
            <span
              className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
                isMenina
                  ? 'bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300'
                  : 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
              }`}
            >
              <User className="w-3 h-3" />
              {isMenina ? 'Menina' : 'Menino'}
            </span>

            {/* City Badge */}
            {isItamoji ? (
              <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                <MapPin className="w-3 h-3" />
                Itamoji
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                <MapPin className="w-3 h-3" />
                {aluno.cidade}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action buttons (stop propagation so clicking them does not toggle presence) */}
      <div
        className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onEdit(aluno)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700 dark:hover:text-indigo-400 transition-colors"
          title="Editar caracteristicas do aluno"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(aluno.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors"
          title="Remover aluno"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
