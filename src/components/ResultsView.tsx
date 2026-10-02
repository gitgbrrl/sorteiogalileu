import React, { useState } from 'react';
import type { Grupo, Aluno } from '../types';
import {
  Users,
  Copy,
  Check,
  Printer,
  RotateCw,
  ArrowRightLeft,
  Disc,
  MapPin,
} from 'lucide-react';

interface ResultsViewProps {
  grupos: Grupo[];
  dataHora?: string;
  onSortearNovamente: () => void;
  onAbrirRoleta: () => void;
  onAtualizarGrupos: (grupos: Grupo[]) => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  grupos,
  dataHora = new Date().toLocaleString('pt-BR'),
  onSortearNovamente,
  onAbrirRoleta,
  onAtualizarGrupos,
}) => {
  const [copiado, setCopiado] = useState(false);
  const [alunoSelecionadoParaTroca, setAlunoSelecionadoParaTroca] = useState<{
    aluno: Aluno;
    grupoIdOrigem: number;
  } | null>(null);

  if (grupos.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800/80 p-8 sm:p-12 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-center space-y-2.5 max-w-lg mx-auto">
        <Users className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
        <h3 className="font-semibold text-base text-slate-800 dark:text-slate-100">
          Nenhum sorteio realizado ainda
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Vá até a aba <strong>Sortear</strong> para definir as regras e gerar os grupos.
        </p>
      </div>
    );
  }

  const handleCopiarWhatsApp = () => {
    let texto = `*🎓 SORTEIO DE GRUPOS - SALA GALILEU*\n`;
    texto += `📅 ${dataHora}\n\n`;

    grupos.forEach((grupo) => {
      const tag = grupo.destaque ? ` (${grupo.destaque})` : '';
      texto += `*${grupo.nome.toUpperCase()}*${tag} (${grupo.alunos.length} alunos):\n`;
      grupo.alunos.forEach((aluno, i) => {
        const extra = aluno.cidade === 'Itamoji' ? ' (Itamoji)' : '';
        texto += `  ${i + 1}. ${aluno.nome}${extra}\n`;
      });
      texto += `\n`;
    });

    texto += `_Gerado pelo Sorteador Galileu_ ✨`;

    navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const handleImprimir = () => {
    window.print();
  };

  const handleSelecionarTroca = (aluno: Aluno, grupoIdOrigem: number) => {
    if (!alunoSelecionadoParaTroca) {
      setAlunoSelecionadoParaTroca({ aluno, grupoIdOrigem });
      return;
    }

    if (alunoSelecionadoParaTroca.aluno.id === aluno.id) {
      setAlunoSelecionadoParaTroca(null);
      return;
    }

    const grupoAId = alunoSelecionadoParaTroca.grupoIdOrigem;
    const grupoBId = grupoIdOrigem;

    const novosGrupos = grupos.map((g) => {
      if (g.id === grupoAId) {
        return {
          ...g,
          alunos: g.alunos.map((a) =>
            a.id === alunoSelecionadoParaTroca.aluno.id ? aluno : a
          ),
        };
      }
      if (g.id === grupoBId) {
        return {
          ...g,
          alunos: g.alunos.map((a) =>
            a.id === aluno.id ? alunoSelecionadoParaTroca.aluno : a
          ),
        };
      }
      return g;
    });

    onAtualizarGrupos(novosGrupos);
    setAlunoSelecionadoParaTroca(null);
  };

  const totalAlunos = grupos.reduce((acc, g) => acc + g.alunos.length, 0);

  return (
    <div className="space-y-4">
      {/* Barra Superior Limpa */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/60 dark:border-slate-800">
        <div>
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            Grupos Formados
            <span className="text-xs font-medium text-slate-400">
              ({grupos.length} grupos • {totalAlunos} alunos)
            </span>
          </h2>
        </div>

        {/* Botões de Ação Compactos */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopiarWhatsApp}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs ${
              copiado
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
            }`}
          >
            {copiado ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiado ? 'Copiado!' : 'Copiar p/ WhatsApp'}
          </button>

          <button
            type="button"
            onClick={handleImprimir}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Imprimir"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Imprimir</span>
          </button>

          <button
            type="button"
            onClick={onSortearNovamente}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Sortear novamente com as mesmas regras"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Sortear De Novo</span>
          </button>

          <button
            type="button"
            onClick={onAbrirRoleta}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer shadow-xs"
          >
            <Disc className="w-3.5 h-3.5" />
            <span>Roleta</span>
          </button>
        </div>
      </div>

      {alunoSelecionadoParaTroca && (
        <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-3.5 h-3.5 text-amber-600" />
            <span>
              Trocando: <strong>{alunoSelecionadoParaTroca.aluno.nome}</strong>. Agora clique em outro aluno para inverter.
            </span>
          </div>
          <button
            onClick={() => setAlunoSelecionadoParaTroca(null)}
            className="underline font-semibold cursor-pointer text-xs"
          >
            Cancelar
          </button>
        </div>
      )}

      {/* Grid de Grupos com Cores Suaves e Elegantes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {grupos.map((grupo) => {
          return (
            <div
              key={grupo.id}
              className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800/90 shadow-xs space-y-2.5"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700/50">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                    {grupo.nome}
                  </h4>
                  {grupo.destaque && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {grupo.destaque}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  {grupo.alunos.length} alunos
                </span>
              </div>

              {/* Lista dos Alunos deste Grupo */}
              <div className="space-y-1">
                {grupo.alunos.map((aluno, i) => {
                  const estaSendoTrocado = alunoSelecionadoParaTroca?.aluno.id === aluno.id;
                  const isMenina = aluno.genero === 'menina';
                  const isItamoji = aluno.cidade.toLowerCase() === 'itamoji';

                  return (
                    <div
                      key={aluno.id}
                      onClick={() => handleSelecionarTroca(aluno, grupo.id)}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                        estaSendoTrocado
                          ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-400 font-semibold'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200'
                      }`}
                      title="Clique para inverter com outro aluno"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="text-[10px] text-slate-400 font-mono w-3.5">
                          {i + 1}.
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isMenina ? 'bg-pink-400' : 'bg-sky-400'
                          }`}
                        />
                        <span className="truncate font-medium">{aluno.nome}</span>
                      </div>

                      {isItamoji && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 shrink-0">
                          <MapPin className="w-2.5 h-2.5" />
                          Itamoji
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
