import React from 'react';
import type { ConfiguracaoSorteio, RegraDuplas } from '../types';
import {
  Users,
  Grid,
  MapPin,
  Sparkles,
  Shuffle,
  Disc,
  Minus,
  Plus,
  CheckCircle2,
  UserX,
} from 'lucide-react';
import { calcularDistribuicaoGrupos } from '../utils/sorter';

interface SortSettingsProps {
  config: ConfiguracaoSorteio;
  onChangeConfig: (novaConfig: ConfiguracaoSorteio) => void;
  totalPresentes: number;
  onSortearInstantaneo: () => void;
  onAbrirRoleta: () => void;
  onAbrirIncompativeis?: () => void;
}

export const SortSettings: React.FC<SortSettingsProps> = ({
  config,
  onChangeConfig,
  totalPresentes,
  onSortearInstantaneo,
  onAbrirRoleta,
  onAbrirIncompativeis,
}) => {
  const handleChange = <K extends keyof ConfiguracaoSorteio>(
    chave: K,
    valor: ConfiguracaoSorteio[K]
  ) => {
    onChangeConfig({
      ...config,
      [chave]: valor,
    });
  };

  const dist = calcularDistribuicaoGrupos(totalPresentes, config);

  const ePossivelDuplas =
    dist.duplas > 0 || (config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 2);

  const valorAtual =
    config.modoDivisao === 'por_quantidade_grupos' ? config.qtdGrupos : config.tamanhoGrupo;

  const alterarValor = (delta: number) => {
    if (config.modoDivisao === 'por_quantidade_grupos') {
      const novo = Math.max(2, Math.min(14, config.qtdGrupos + delta));
      handleChange('qtdGrupos', novo);
    } else {
      const novo = Math.max(2, Math.min(10, config.tamanhoGrupo + delta));
      handleChange('tamanhoGrupo', novo);
    }
  };

  const aplicarAtalho = (tipo: 'duplas' | 'trios' | 'quartetos') => {
    if (tipo === 'duplas') {
      onChangeConfig({
        ...config,
        modoDivisao: 'por_tamanho_grupo',
        tamanhoGrupo: 2,
        evitarAlunoSozinho: true,
      });
    } else if (tipo === 'trios') {
      onChangeConfig({
        ...config,
        modoDivisao: 'por_tamanho_grupo',
        tamanhoGrupo: 3,
        evitarAlunoSozinho: true,
      });
    } else if (tipo === 'quartetos') {
      onChangeConfig({
        ...config,
        modoDivisao: 'por_tamanho_grupo',
        tamanhoGrupo: 4,
        evitarAlunoSozinho: true,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Banner de Cálculo Automático Inteligente */}
      <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-bold text-indigo-950 dark:text-indigo-200">
              Divisão Automática Calculada:
            </div>
            <div className="text-base sm:text-lg font-bold text-indigo-700 dark:text-indigo-300 capitalize">
              {dist.descricao}
            </div>
          </div>
        </div>

        <div className="text-sm text-indigo-700 dark:text-indigo-300 font-bold sm:text-right">
          <span>{dist.numGrupos} grupos no total</span>
          <span className="text-slate-400 dark:text-slate-500 ml-1.5 font-normal">
            ({totalPresentes} presentes)
          </span>
        </div>
      </div>

      {/* Card Principal de Configuração */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8 shadow-xs space-y-7">
        {/* Atalhos Rápidos */}
        <div>
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2.5">
            Atalhos Populares
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => aplicarAtalho('duplas')}
              className={`py-3 px-4 rounded-2xl border text-sm sm:text-base font-bold transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 2
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/30'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
              }`}
            >
              Duplas (2)
            </button>
            <button
              type="button"
              onClick={() => aplicarAtalho('trios')}
              className={`py-3 px-4 rounded-2xl border text-sm sm:text-base font-bold transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 3
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/30'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
              }`}
            >
              Trios (3)
            </button>
            <button
              type="button"
              onClick={() => aplicarAtalho('quartetos')}
              className={`py-3 px-4 rounded-2xl border text-sm sm:text-base font-bold transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 4
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/30'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60'
              }`}
            >
              Quartetos (4)
            </button>
          </div>
        </div>

        {/* Alternador de Modo */}
        <div>
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2.5">
            Como definir os grupos
          </div>
          <div className="grid grid-cols-2 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => handleChange('modoDivisao', 'por_quantidade_grupos')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all cursor-pointer ${
                config.modoDivisao === 'por_quantidade_grupos'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              Por Quantidade de Grupos
            </button>
            <button
              type="button"
              onClick={() => handleChange('modoDivisao', 'por_tamanho_grupo')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              Por Alunos por Grupo
            </button>
          </div>
        </div>

        {/* Seletor Numérico com Botões */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/60">
          <div>
            <div className="text-base font-bold text-slate-800 dark:text-slate-100">
              {config.modoDivisao === 'por_quantidade_grupos'
                ? 'Número de Grupos Desejado'
                : 'Pessoas por Grupo'}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Formará <strong className="text-slate-800 dark:text-slate-100">{dist.numGrupos} grupos</strong> ({dist.descricao})
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => alterarValor(-1)}
              disabled={valorAtual <= 2}
              className="w-11 h-11 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer shadow-xs"
            >
              <Minus className="w-5 h-5" />
            </button>

            <span className="w-16 text-center text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400">
              {valorAtual}
            </span>

            <button
              type="button"
              onClick={() => alterarValor(1)}
              disabled={valorAtual >= Math.min(14, totalPresentes)}
              className="w-11 h-11 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer shadow-xs"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Ferramenta Automática para Ímpar */}
        <div
          onClick={() => handleChange('evitarAlunoSozinho', !config.evitarAlunoSozinho)}
          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
            config.evitarAlunoSozinho
              ? 'border-indigo-400 dark:border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30'
              : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }`}
        >
          <div className="pr-3">
            <div className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>🤝 Ajuste Automático para Ímpar / Sobras</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Ativo
              </span>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Se o total de alunos for ímpar ao fazer duplas, forma automaticamente 1 trio para <strong>ninguém ficar sozinho</strong> (ex: 6 duplas e 1 trio).
            </div>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
              config.evitarAlunoSozinho ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                config.evitarAlunoSozinho ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </div>
        </div>

        {/* Ferramenta para Separar Alunos (Não sentar juntos) */}
        <div
          onClick={onAbrirIncompativeis}
          className="p-4 rounded-2xl border-2 border-red-200 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/20 hover:border-red-300 dark:hover:border-red-800 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-300 flex items-center justify-center shrink-0">
              <UserX className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <span>🚫 Separar Alunos (Não sentar juntos)</span>
                {config.paresIncompativeis && config.paresIncompativeis.length > 0 ? (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-red-600 text-white shadow-2xs">
                    {config.paresIncompativeis.length}{' '}
                    {config.paresIncompativeis.length === 1 ? 'par ativo' : 'pares ativos'}
                  </span>
                ) : (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    Nenhum
                  </span>
                )}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Alunos configurados aqui <strong>nunca cairão no mesmo grupo ou dupla</strong>.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAbrirIncompativeis?.();
            }}
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors shadow-2xs cursor-pointer self-start sm:self-auto shrink-0"
          >
            Configurar Pares →
          </button>
        </div>

        {/* Regras Especiais em Switches */}
        <div className="space-y-3.5">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Regras de Agrupamento
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Isolar Itamoji */}
            <div
              onClick={() => handleChange('isolarItamoji', !config.isolarItamoji)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                config.isolarItamoji
                  ? 'border-amber-400 dark:border-amber-600 bg-amber-50/70 dark:bg-amber-950/30'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="pr-2">
                <div className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  Isolar Alunos de Itamoji
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Junta a turma de Itamoji no mesmo grupo
                </div>
              </div>
              <div
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                  config.isolarItamoji ? 'bg-amber-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    config.isolarItamoji ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>

            {/* Separar Meninas */}
            <div
              onClick={() => handleChange('isolarMeninas', !config.isolarMeninas)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                config.isolarMeninas
                  ? 'border-pink-400 dark:border-pink-600 bg-pink-50/70 dark:bg-pink-950/30'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="pr-2">
                <div className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <span className="text-pink-500 font-bold text-sm">👧</span>
                  Grupo Só de Meninas
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Cria grupo exclusivo feminino
                </div>
              </div>
              <div
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                  config.isolarMeninas ? 'bg-pink-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    config.isolarMeninas ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>

            {/* Equilibrar Gêneros */}
            <div
              onClick={() => {
                if (!config.isolarMeninas) {
                  handleChange('equilibrarGenero', !config.equilibrarGenero);
                }
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                config.isolarMeninas ? 'opacity-40 pointer-events-none' : ''
              } ${
                config.equilibrarGenero && !config.isolarMeninas
                  ? 'border-indigo-400 dark:border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/30'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="pr-2">
                <div className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100">
                  Equilibrar Meninos e Meninas
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Distribui proporções iguais entre grupos
                </div>
              </div>
              <div
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                  config.equilibrarGenero && !config.isolarMeninas
                    ? 'bg-indigo-600'
                    : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    config.equilibrarGenero && !config.isolarMeninas
                      ? 'translate-x-5'
                      : 'translate-x-0'
                  }`}
                />
              </div>
            </div>

            {/* Regras para Duplas */}
            <div
              className={`p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-center ${
                ePossivelDuplas ? 'opacity-100' : 'opacity-40 pointer-events-none'
              }`}
            >
              <div className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 mb-1.5">
                Regra para Duplas
              </div>
              <select
                value={config.regrasDuplas}
                onChange={(e) => handleChange('regrasDuplas', e.target.value as RegraDuplas)}
                className="w-full text-xs sm:text-sm py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold"
              >
                <option value="livre">Qualquer gênero (Livre)</option>
                <option value="mesmo_genero">Mesmo gênero (M+M / F+F)</option>
                <option value="generos_opostos">Misto (1 Menino + 1 Menina)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Ordem da Roleta */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2.5">
            Ao girar a roleta
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => handleChange('ordemRoleta', 'rodizio')}
              className={`py-2.5 px-3.5 rounded-xl border text-center transition-all cursor-pointer font-bold ${
                config.ordemRoleta === 'rodizio'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              1 de cada grupo por vez (Rodízio)
            </button>
            <button
              type="button"
              onClick={() => handleChange('ordemRoleta', 'grupo_a_grupo')}
              className={`py-2.5 px-3.5 rounded-xl border text-center transition-all cursor-pointer font-bold ${
                config.ordemRoleta === 'grupo_a_grupo'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              Preencher grupo a grupo
            </button>
          </div>
        </div>
      </div>

      {/* Botões de Ação Principais */}
      <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
        <button
          type="button"
          onClick={onSortearInstantaneo}
          disabled={totalPresentes === 0}
          className="w-full sm:w-1/2 py-4 px-5 rounded-2xl font-bold text-base text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm flex items-center justify-center gap-2.5 cursor-pointer transition-all active:scale-[0.99] disabled:opacity-50"
        >
          <Shuffle className="w-5 h-5 text-slate-500" />
          Sorteio Rápido
        </button>

        <button
          type="button"
          onClick={onAbrirRoleta}
          disabled={totalPresentes === 0}
          className="w-full sm:w-1/2 py-4 px-5 rounded-2xl font-bold text-base text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2.5 cursor-pointer transition-all active:scale-[0.99] disabled:opacity-50"
        >
          <Disc className="w-5 h-5 animate-spin-slow" />
          Girar Roleta Animada
        </button>
      </div>
    </div>
  );
};
