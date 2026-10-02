import React from 'react';
import { X, Sun, Moon, Sliders, HelpCircle, RotateCcw, Zap, Gauge, Clock } from 'lucide-react';
import type { VelocidadeRoleta } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tema: 'light' | 'dark';
  onMudarTema: (tema: 'light' | 'dark') => void;
  velocidadeRoleta: VelocidadeRoleta;
  onMudarVelocidadeRoleta: (velocidade: VelocidadeRoleta) => void;
  onRestaurarConfiguracoes: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  tema,
  onMudarTema,
  velocidadeRoleta,
  onMudarVelocidadeRoleta,
  onRestaurarConfiguracoes,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
              Configurações do Sistema
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Velocidade da Roleta */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-indigo-500" />
              Velocidade da Roleta
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onMudarVelocidadeRoleta('rapida')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  velocidadeRoleta === 'rapida'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="w-7 h-7 mx-auto rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center mb-1.5">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Rápida</div>
                <div className="text-[10px] text-slate-400">~1.7s por giro</div>
              </button>

              <button
                type="button"
                onClick={() => onMudarVelocidadeRoleta('normal')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  velocidadeRoleta === 'normal'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="w-7 h-7 mx-auto rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 flex items-center justify-center mb-1.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Normal</div>
                <div className="text-[10px] text-slate-400">~3.5s por giro</div>
              </button>

              <button
                type="button"
                onClick={() => onMudarVelocidadeRoleta('lenta')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  velocidadeRoleta === 'lenta'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="w-7 h-7 mx-auto rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 flex items-center justify-center mb-1.5">
                  <Gauge className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Lenta</div>
                <div className="text-[10px] text-slate-400">Suspense (~5.8s)</div>
              </button>
            </div>
          </div>

          {/* Seletor de Tema (Claro padrão / Escuro nas configurações) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Tema da Interface
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onMudarTema('light')}
                className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                  tema === 'light'
                    ? 'border-indigo-600 bg-indigo-50/60 text-indigo-900 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="p-2 rounded-xl bg-amber-100 text-amber-600">
                  <Sun className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-sm">Tema Claro</div>
                  <div className="text-[11px] text-slate-500">Padrão original</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onMudarTema('dark')}
                className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                  tema === 'dark'
                    ? 'border-indigo-500 bg-slate-800 text-slate-100 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="p-2 rounded-xl bg-indigo-950 text-indigo-300">
                  <Moon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-sm">Tema Escuro</div>
                  <div className="text-[11px] text-slate-400">Modo noturno</div>
                </div>
              </button>
            </div>
          </div>

          {/* Guia de uso rápido */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-indigo-500" />
              Recursos inteligentes:
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-500 dark:text-slate-400">
              <li>
                <strong>Falta do aluno:</strong> Clique sobre o aluno na lista; o nome fica riscado em vermelho e ele não entra no sorteio.
              </li>
              <li>
                <strong>Duplas e Trios (Ímpar):</strong> O sistema calcula automaticamente se sobrar alguém ímpar e forma um trio, para ninguém ficar sozinho.
              </li>
              <li>
                <strong>Regra Itamoji:</strong> Junta quem mora em Itamoji no mesmo grupo para facilitar reuniões extraclasse.
              </li>
              <li>
                <strong>Trocar alunos:</strong> Na tabela de resultados, clique em um aluno e depois em outro para inverter seus grupos.
              </li>
            </ul>
          </div>

          {/* Botão para restaurar padrões */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <button
              type="button"
              onClick={onRestaurarConfiguracoes}
              className="text-xs text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar regras padrão
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
