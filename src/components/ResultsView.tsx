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
import { obterCorGrupo } from '../utils/groupColors';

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
      <div className="bg-white dark:bg-slate-800 p-8 sm:p-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3 max-w-lg mx-auto shadow-sm">
        <Users className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
          Nenhum sorteio realizado ainda
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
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
    <div className="space-y-5">
      {/* Barra Superior */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2.5">
            Grupos Formados
            <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
              ({grupos.length} grupos • {totalAlunos} alunos)
            </span>
          </h2>
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCopiarWhatsApp}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-sm ${
              copiado
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100'
            }`}
          >
            {copiado ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiado ? 'Copiado!' : 'Copiar WhatsApp'}
          </button>

          <button
            type="button"
            onClick={handleImprimir}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-colors cursor-pointer shadow-xs"
            title="Imprimir"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Imprimir</span>
          </button>

          <button
            type="button"
            onClick={onSortearNovamente}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-colors cursor-pointer shadow-xs"
            title="Sortear novamente com as mesmas regras"
          >
            <RotateCw className="w-4 h-4" />
            <span>Sortear De Novo</span>
          </button>

          <button
            type="button"
            onClick={onAbrirRoleta}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer shadow-md shadow-indigo-600/20"
          >
            <Disc className="w-4 h-4" />
            <span>Roleta</span>
          </button>
        </div>
      </div>

      {alunoSelecionadoParaTroca && (
        <div className="p-3 bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 rounded-2xl text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <ArrowRightLeft className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Trocando: <strong>{alunoSelecionadoParaTroca.aluno.nome}</strong>. Agora clique em outro aluno em qualquer grupo para inverter posições.
            </span>
          </div>
          <button
            onClick={() => setAlunoSelecionadoParaTroca(null)}
            className="underline font-bold cursor-pointer text-sm ml-2"
          >
            Cancelar
          </button>
        </div>
      )}

      {/* Grid de Grupos com Cores Vivas e Distintas por Grupo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {grupos.map((grupo) => {
          const cor = obterCorGrupo(grupo.id);

          return (
            <div
              key={grupo.id}
              className={`rounded-2xl border-2 ${cor.border} bg-white dark:bg-slate-800/95 shadow-xs overflow-hidden transition-all hover:shadow-md`}
            >
              {/* Topo colorido do grupo */}
              <div className={`px-4 py-3 flex items-center justify-between ${cor.headerBg}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`px-3 py-1 rounded-xl text-sm font-bold shadow-xs ${cor.badge}`}>
                    {grupo.nome}
                  </span>
                  {grupo.destaque && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-200 shadow-xs border border-slate-200/50 dark:border-slate-700/50">
                      {grupo.destaque}
                    </span>
                  )}
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${cor.pillBg}`}>
                  {grupo.alunos.length} {grupo.alunos.length === 1 ? 'aluno' : 'alunos'}
                </span>
              </div>

              {/* Lista dos Alunos deste Grupo */}
              <div className="p-3 space-y-1.5">
                {grupo.alunos.map((aluno, i) => {
                  const estaSendoTrocado = alunoSelecionadoParaTroca?.aluno.id === aluno.id;
                  const isMenina = aluno.genero === 'menina';
                  const isItamoji = aluno.cidade.toLowerCase() === 'itamoji';

                  return (
                    <div
                      key={aluno.id}
                      onClick={() => handleSelecionarTroca(aluno, grupo.id)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all cursor-pointer select-none ${
                        estaSendoTrocado
                          ? 'bg-amber-100 text-amber-950 ring-2 ring-amber-500 font-bold scale-[1.01]'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-700/60 text-slate-800 dark:text-slate-100 border border-transparent hover:border-slate-200 dark:hover:border-slate-700'
                      }`}
                      title="Clique para trocar de grupo com outro aluno"
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span className="text-xs text-slate-400 font-mono w-4">
                          {i + 1}.
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isMenina ? 'bg-pink-500' : 'bg-sky-500'
                          }`}
                        />
                        <span className="truncate font-semibold">{aluno.nome}</span>
                      </div>

                      {isItamoji && (
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 font-semibold shrink-0 ml-1">
                          <MapPin className="w-3 h-3" />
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
