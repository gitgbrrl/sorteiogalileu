import React from 'react';
import { Settings, Users, Sliders, Trophy } from 'lucide-react';

interface HeaderProps {
  abaAtiva: 'alunos' | 'config' | 'resultado';
  onMudarAba: (aba: 'alunos' | 'config' | 'resultado') => void;
  totalPresentes: number;
  totalGrupos: number;
  onAbrirConfiguracoes: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  abaAtiva,
  onMudarAba,
  totalPresentes,
  totalGrupos,
  onAbrirConfiguracoes,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        {/* Marca limpa */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-xs">
            G
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white leading-none">
              Sorteador Galileu
            </h1>
            <span className="text-[10px] text-slate-400 font-medium">Turma</span>
          </div>
        </div>

        {/* Abas Minimalistas */}
        <nav className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-medium">
          <button
            type="button"
            onClick={() => onMudarAba('alunos')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              abaAtiva === 'alunos'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-semibold'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Alunos</span>
            <span className="ml-0.5 text-[10px] opacity-75">({totalPresentes})</span>
          </button>

          <button
            type="button"
            onClick={() => onMudarAba('config')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              abaAtiva === 'config'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-semibold'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Sortear</span>
          </button>

          <button
            type="button"
            onClick={() => onMudarAba('resultado')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              abaAtiva === 'resultado'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-semibold'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Grupos</span>
            {totalGrupos > 0 && (
              <span className="ml-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                ({totalGrupos})
              </span>
            )}
          </button>
        </nav>

        {/* Botão de Ajustes */}
        <button
          type="button"
          onClick={onAbrirConfiguracoes}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title="Configurações e Tema"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
