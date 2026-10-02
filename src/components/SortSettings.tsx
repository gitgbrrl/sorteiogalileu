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
} from 'lucide-react';
import { calcularDistribuicaoGrupos } from '../utils/sorter';

interface SortSettingsProps {
  config: ConfiguracaoSorteio;
  onChangeConfig: (novaConfig: ConfiguracaoSorteio) => void;
  totalPresentes: number;
  onSortearInstantaneo: () => void;
  onAbrirRoleta: () => void;
}

export const SortSettings: React.FC<SortSettingsProps> = ({
  config,
  onChangeConfig,
  totalPresentes,
  onSortearInstantaneo,
  onAbrirRoleta,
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
      <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-indigo-950 dark:text-indigo-200">
              Divisão Automática Calculada:
            </div>
            <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 capitalize">
              {dist.descricao}
            </div>
          </div>
        </div>

        <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium sm:text-right">
          <span>{dist.numGrupos} grupos no total</span>
          <span className="text-slate-400 ml-1">({totalPresentes} presentes)</span>
        </div>
      </div>

      {/* Card Principal de Configuração */}
      <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-5 sm:p-7 shadow-xs space-y-6">
        {/* Atalhos Rápidos */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Atalhos Populares
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => aplicarAtalho('duplas')}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 2
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              Duplas (2)
            </button>
            <button
              type="button"
              onClick={() => aplicarAtalho('trios')}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 3
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              Trios (3)
            </button>
            <button
              type="button"
              onClick={() => aplicarAtalho('quartetos')}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 4
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              Quartetos (4)
            </button>
          </div>
        </div>

        {/* Alternador de Modo (Segmented Control) */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Como definir os grupos
          </div>
          <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => handleChange('modoDivisao', 'por_quantidade_grupos')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all cursor-pointer ${
                config.modoDivisao === 'por_quantidade_grupos'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              Por Quantidade de Grupos
            </button>
            <button
              type="button"
              onClick={() => handleChange('modoDivisao', 'por_tamanho_grupo')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all cursor-pointer ${
                config.modoDivisao === 'por_tamanho_grupo'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Por Alunos por Grupo
            </button>
          </div>
        </div>

        {/* Seletor Numérico com Botões */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-700/50">
          <div>
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {config.modoDivisao === 'por_quantidade_grupos'
                ? 'Número de Grupos Desejado'
                : 'Pessoas por Grupo'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Formará <strong className="text-slate-700 dark:text-slate-200">{dist.numGrupos} grupos</strong> ({dist.descricao})
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => alterarValor(-1)}
              disabled={valorAtual <= 2}
              className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>

            <span className="w-14 text-center text-xl font-bold text-indigo-600 dark:text-indigo-400">
              {valorAtual}
            </span>

            <button
              type="button"
              onClick={() => alterarValor(1)}
              disabled={valorAtual >= Math.min(14, totalPresentes)}
              className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Ferramenta Automática para Ímpar (Ex: 6 duplas e 1 trio) */}
        <div
          onClick={() => handleChange('evitarAlunoSozinho', !config.evitarAlunoSozinho)}
          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
            config.evitarAlunoSozinho
              ? 'border-indigo-300 dark:border-indigo-600/60 bg-indigo-50/50 dark:bg-indigo-950/20'
              : 'border-slate-200/80 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }`}
        >
          <div className="pr-3">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span>🤝 Ajuste Automático para Ímpar / Sobras</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Recomendado
              </span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Se o total de alunos for ímpar ao fazer duplas, forma automaticamente 1 trio para <strong>ninguém ficar sozinho</strong> (ex: 6 duplas e 1 trio).
            </div>
          </div>
          <div
            className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${
              config.evitarAlunoSozinho ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                config.evitarAlunoSozinho ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </div>
        </div>

        {/* Regras Especiais em Formato de Switches Limpos */}
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Regras de Agrupamento
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Isolar Itamoji */}
            <div
              onClick={() => handleChange('isolarItamoji', !config.isolarItamoji)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                config.isolarItamoji
                  ? 'border-amber-300 dark:border-amber-600/60 bg-amber-50/50 dark:bg-amber-950/20'
                  : 'border-slate-200/80 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="pr-2">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  Isolar Alunos de Itamoji
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Junta a turma de Itamoji no mesmo grupo
                </div>
              </div>
              <div
                className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${
                  config.isolarItamoji ? 'bg-amber-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                    config.isolarItamoji ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>

            {/* Separar Meninas */}
            <div
              onClick={() => handleChange('isolarMeninas', !config.isolarMeninas)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                config.isolarMeninas
                  ? 'border-pink-300 dark:border-pink-600/60 bg-pink-50/50 dark:bg-pink-950/20'
                  : 'border-slate-200/80 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="pr-2">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <span className="text-pink-500 font-bold text-xs">👧</span>
                  Grupo Só de Meninas
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Cria grupo exclusivo feminino
                </div>
              </div>
              <div
                className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${
                  config.isolarMeninas ? 'bg-pink-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                    config.isolarMeninas ? 'translate-x-4' : 'translate-x-0'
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
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                config.isolarMeninas ? 'opacity-40 pointer-events-none' : ''
              } ${
                config.equilibrarGenero && !config.isolarMeninas
                  ? 'border-indigo-300 dark:border-indigo-600/60 bg-indigo-50/50 dark:bg-indigo-950/20'
                  : 'border-slate-200/80 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="pr-2">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Equilibrar Meninos e Meninas
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Distribui proporções iguais entre grupos
                </div>
              </div>
              <div
                className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${
                  config.equilibrarGenero && !config.isolarMeninas
                    ? 'bg-indigo-600'
                    : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                    config.equilibrarGenero && !config.isolarMeninas
                      ? 'translate-x-4'
                      : 'translate-x-0'
                  }`}
                />
              </div>
            </div>

            {/* Regras para Duplas */}
            <div
              className={`p-3 rounded-xl border border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-center ${
                ePossivelDuplas ? 'opacity-100' : 'opacity-40 pointer-events-none'
              }`}
            >
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                Regra para Duplas
              </div>
              <select
                value={config.regrasDuplas}
                onChange={(e) => handleChange('regrasDuplas', e.target.value as RegraDuplas)}
                className="w-full text-xs py-1 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                <option value="livre">Qualquer gênero (Livre)</option>
                <option value="mesmo_genero">Mesmo gênero (M+M / F+F)</option>
                <option value="generos_opostos">Misto (1 Menino + 1 Menina)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Ordem da Roleta */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/50">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Ao girar a roleta
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleChange('ordemRoleta', 'rodizio')}
              className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                config.ordemRoleta === 'rodizio'
                  ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 font-semibold'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              1 de cada grupo por vez (Rodízio)
            </button>
            <button
              type="button"
              onClick={() => handleChange('ordemRoleta', 'grupo_a_grupo')}
              className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                config.ordemRoleta === 'grupo_a_grupo'
                  ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 font-semibold'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              Preencher grupo a grupo
            </button>
          </div>
        </div>
      </div>

      {/* Botões de Ação Principais e Confortáveis */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <button
          type="button"
          onClick={onSortearInstantaneo}
          disabled={totalPresentes === 0}
          className="w-full sm:w-1/2 py-3 px-4 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/70 shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99] disabled:opacity-50"
        >
          <Shuffle className="w-4 h-4 text-slate-500" />
          Sorteio Rápido
        </button>

        <button
          type="button"
          onClick={onAbrirRoleta}
          disabled={totalPresentes === 0}
          className="w-full sm:w-1/2 py-3 px-4 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99] disabled:opacity-50"
        >
          <Disc className="w-4 h-4 animate-spin-slow" />
          Girar Roleta Animada
        </button>
      </div>
    </div>
  );
};
