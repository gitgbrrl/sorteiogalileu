import React, { useState } from 'react';
import type { Aluno, Genero } from '../types';
import { X, FileText, CheckCircle2 } from 'lucide-react';

interface BulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (novosAlunos: Aluno[]) => void;
}

export const BulkImportModal: React.FC<BulkImportModalProps> = ({
  isOpen,
  onClose,
  onImport,
}) => {
  const [texto, setTexto] = useState('');
  const [cidadePadrao, setCidadePadrao] = useState<'Local' | 'Itamoji'>('Local');

  if (!isOpen) return null;

  const handleProcessar = () => {
    const linhas = texto.split('\n').map((l) => l.trim()).filter(Boolean);
    if (linhas.length === 0) return;

    // Converte cada linha em um aluno
    const novos: Aluno[] = linhas.map((linha, index) => {
      // Suporta formato "Nome - menina - itamoji" ou apenas "Nome"
      let nome = linha;
      let genero: Genero = 'menino';
      let cidade = cidadePadrao;

      const partes = linha.split(/[-–;,]/).map((p) => p.trim());
      if (partes.length > 1) {
        nome = partes[0];
        const resto = partes.slice(1).join(' ').toLowerCase();

        if (resto.includes('menina') || resto.includes('f') || resto.includes('fem')) {
          genero = 'menina';
        } else if (resto.includes('menino') || resto.includes('m') || resto.includes('masc')) {
          genero = 'menino';
        }

        if (resto.includes('itamoji')) {
          cidade = 'Itamoji';
        }
      }

      return {
        id: `import-${Date.now()}-${index}`,
        nome,
        genero,
        cidade,
        presente: true,
      };
    });

    onImport(novos);
    setTexto('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
              Importar Lista da Sala em Massa
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Cole os nomes dos alunos (um por linha). Você também pode especificar gênero e cidade na mesma linha, por exemplo:
            <br />
            <code className="text-[11px] bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-indigo-600 dark:text-indigo-400">
              Mariana Souza - menina - Itamoji
            </code>
          </p>

          <textarea
            rows={8}
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ana Carolina&#10;Beatriz Santos - menina - Itamoji&#10;Carlos Eduardo - menino&#10;Daniel Oliveira"
            className="w-full px-3.5 py-2.5 font-mono text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Cidade padrão para nomes sem especificação:</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCidadePadrao('Local')}
                className={`px-2.5 py-1 rounded-md border font-medium ${
                  cidadePadrao === 'Local'
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                Local
              </button>
              <button
                type="button"
                onClick={() => setCidadePadrao('Itamoji')}
                className={`px-2.5 py-1 rounded-md border font-medium ${
                  cidadePadrao === 'Itamoji'
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                Itamoji
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleProcessar}
              disabled={!texto.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:pointer-events-none shadow-sm shadow-indigo-600/30 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              Substituir / Importar Lista
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
