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
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Título Limpo */}
        <h1 className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          Sorteio Galileu
        </h1>

        {/* Abas */}
        <nav className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/90 p-1.5 rounded-2xl text-sm font-semibold">
          <button
            type="button"
            onClick={() => onMudarAba('alunos')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
              abaAtiva === 'alunos'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Alunos</span>
            <span className="ml-0.5 text-xs opacity-75">({totalPresentes})</span>
          </button>

          <button
            type="button"
            onClick={() => onMudarAba('config')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
              abaAtiva === 'config'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Sortear</span>
          </button>

          <button
            type="button"
            onClick={() => onMudarAba('resultado')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
              abaAtiva === 'resultado'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Grupos</span>
            {totalGrupos > 0 && (
              <span className="ml-0.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                ({totalGrupos})
              </span>
            )}
          </button>
        </nav>

        {/* Botão de Ajustes */}
        <button
          type="button"
          onClick={onAbrirConfiguracoes}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title="Configurações e Tema"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
