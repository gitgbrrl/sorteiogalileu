import React, { useState } from 'react';
import type { Grupo, Aluno } from '../types';
import {
  Users,
  Copy,
  Check,
  Printer,
  RotateCw,
  Calendar,
  Sparkles,
  ArrowRightLeft,
  Disc,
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
      <div className="bg-white dark:bg-slate-800/80 p-8 sm:p-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
        <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/50 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
          <Users className="w-8 h-8" />
        </div>
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
          Nenhum Sorteio Realizado Ainda
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Defina as opções na seção acima e clique em <strong>Sorteio Instantâneo</strong> ou abra a <strong>Roleta Animada</strong> para sortear os grupos da sua turma.
        </p>
      </div>
    );
  }

  // Gera o texto formatado para o WhatsApp
  const handleCopiarWhatsApp = () => {
    let texto = `*🎓 SORTEIO DE GRUPOS - SALA GALILEU*\n`;
    texto += `📅 Data: ${dataHora}\n\n`;

    grupos.forEach((grupo) => {
      const tag = grupo.destaque ? ` (${grupo.destaque})` : '';
      texto += `*${grupo.nome.toUpperCase()}*${tag} - ${grupo.alunos.length} alunos:\n`;
      grupo.alunos.forEach((aluno, i) => {
        const extra = aluno.cidade === 'Itamoji' ? ' (Itamoji)' : '';
        texto += `  ${i + 1}. ${aluno.nome}${extra}\n`;
      });
      texto += `\n`;
    });

    texto += `_Gerado pelo Sorteador Galileu_ 🚀`;

    navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const handleImprimir = () => {
    window.print();
  };

  // Troca de aluno entre grupos
  const handleSelecionarTroca = (aluno: Aluno, grupoIdOrigem: number) => {
    if (!alunoSelecionadoParaTroca) {
      setAlunoSelecionadoParaTroca({ aluno, grupoIdOrigem });
      return;
    }

    if (alunoSelecionadoParaTroca.aluno.id === aluno.id) {
      setAlunoSelecionadoParaTroca(null);
      return;
    }

    // Executa a troca entre os dois alunos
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
    <div className="bg-white dark:bg-slate-800/80 p-5 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-6">
      {/* Barra de Título e Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-lg">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
              Grupos Sorteados
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {dataHora}
            </span>
            <span>•</span>
            <span>{grupos.length} Grupos formados ({totalAlunos} alunos)</span>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopiarWhatsApp}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all cursor-pointer ${
              copiado
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
            }`}
          >
            {copiado ? (
              <>
                <Check className="w-4 h-4" />
                Copiado p/ WhatsApp!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar p/ WhatsApp
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleImprimir}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
            title="Imprimir resultados"
          >
            <Printer className="w-4 h-4" />
            Imprimir
          </button>

          <button
            type="button"
            onClick={onSortearNovamente}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors cursor-pointer"
            title="Sortear novamente com as mesmas regras"
          >
            <RotateCw className="w-4 h-4" />
            Sortear Novamente
          </button>

          <button
            type="button"
            onClick={onAbrirRoleta}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs transition-colors cursor-pointer"
            title="Sortear com a roleta animada"
          >
            <Disc className="w-4 h-4" />
            Girar na Roleta
          </button>
        </div>
      </div>

      {alunoSelecionadoParaTroca && (
        <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-amber-600" />
            <span>
              Trocando aluno: <strong>{alunoSelecionadoParaTroca.aluno.nome}</strong>. Agora clique em outro aluno para inverter de grupo!
            </span>
          </div>
          <button
            onClick={() => setAlunoSelecionadoParaTroca(null)}
            className="underline font-semibold cursor-pointer"
          >
            Cancelar
          </button>
        </div>
      )}

      {/* Grid de Grupos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {grupos.map((grupo, gIndex) => {
          // Borda com cores temáticas leves para cada grupo
          const coresCards = [
            'border-t-indigo-500',
            'border-t-emerald-500',
            'border-t-amber-500',
            'border-t-pink-500',
            'border-t-blue-500',
            'border-t-purple-500',
            'border-t-rose-500',
            'border-t-teal-500',
          ];
          const bordaTopo = coresCards[gIndex % coresCards.length];

          return (
            <div
              key={grupo.id}
              className={`p-4 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-900/40 border-t-4 ${bordaTopo} shadow-xs space-y-3`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">
                    {grupo.nome}
                  </h4>
                  {grupo.destaque && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {grupo.destaque}
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {grupo.alunos.length} alunos
                </span>
              </div>

              {/* Lista dos Alunos deste Grupo */}
              <div className="space-y-1.5">
                {grupo.alunos.map((aluno, i) => {
                  const estaSendoTrocado =
                    alunoSelecionadoParaTroca?.aluno.id === aluno.id;

                  return (
                    <div
                      key={aluno.id}
                      onClick={() => handleSelecionarTroca(aluno, grupo.id)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                        estaSendoTrocado
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 ring-2 ring-amber-500/30'
                          : 'border-slate-200/70 dark:border-slate-700/50 bg-white dark:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500'
                      }`}
                      title="Clique para trocar de grupo com outro aluno"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-[10px] font-mono flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                          {aluno.nome}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 flex-shrink-0">
                        {aluno.cidade === 'Itamoji' && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 font-semibold">
                            Itamoji
                          </span>
                        )}
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            aluno.genero === 'menina'
                              ? 'bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300'
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                          }`}
                        >
                          {aluno.genero === 'menina' ? 'F' : 'M'}
                        </span>
                      </div>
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
