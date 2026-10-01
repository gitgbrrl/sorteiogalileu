import React from 'react';
import { X, Sun, Moon, Sliders, HelpCircle, RotateCcw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tema: 'light' | 'dark';
  onMudarTema: (tema: 'light' | 'dark') => void;
  onRestaurarConfiguracoes: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  tema,
  onMudarTema,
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
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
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
              Como usar os recursos:
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-500 dark:text-slate-400">
              <li>
                <strong>Falta do aluno:</strong> Clique sobre o aluno na lista; o nome fica riscado em vermelho e ele não entra no sorteio.
              </li>
              <li>
                <strong>Regra Itamoji:</strong> Marca alunos da outra cidade e junta-os no mesmo grupo para facilitar reuniões extraclasse.
              </li>
              <li>
                <strong>Roleta Animada:</strong> Você pode escolher preencher cada grupo inteiro ou girar em rodízio (1 aluno por grupo).
              </li>
              <li>
                <strong>Trocar alunos:</strong> Na tabela de resultados, clique em um aluno e depois em outro para inverter seus grupos.
              </li>
              <li>
                <strong>WhatsApp:</strong> Clique no botão de copiar para gerar uma mensagem formatada e colar direto no chat da turma.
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
