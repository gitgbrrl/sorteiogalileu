import React from 'react';
import { Settings, Sparkles, Users, Sliders, Trophy } from 'lucide-react';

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
    <header className="sticky top-0 z-30 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo / Marca */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              Sorteador Galileu
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300">
                Sala
              </span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Sorteio inteligente de grupos, presença & roleta animada
            </p>
          </div>
        </div>

        {/* Abas de Navegação Centralizadas */}
        <nav className="flex items-center gap-1 bg-slate-100/90 dark:bg-slate-800/90 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onMudarAba('alunos')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              abaAtiva === 'alunos'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">1. Alunos</span>
            <span className="sm:hidden">Alunos</span>
            <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-indigo-50 dark:bg-indigo-950 text-[10px] text-indigo-600 dark:text-indigo-400">
              {totalPresentes}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onMudarAba('config')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              abaAtiva === 'config'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">2. Configurar & Sortear</span>
            <span className="sm:hidden">Sortear</span>
          </button>

          <button
            type="button"
            onClick={() => onMudarAba('resultado')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              abaAtiva === 'resultado'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">3. Grupos</span>
            <span className="sm:hidden">Grupos</span>
            {totalGrupos > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                {totalGrupos}
              </span>
            )}
          </button>
        </nav>

        {/* Botão de Configurações / Tema */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onAbrirConfiguracoes}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            title="Configurações e Tema Escuro"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
