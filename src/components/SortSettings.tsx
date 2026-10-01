import React from 'react';
import type { ConfiguracaoSorteio, RegraDuplas } from '../types';
import {
  Sliders,
  Users,
  Grid,
  ShieldCheck,
  MapPin,
  Sparkles,
  Shuffle,
  Disc,
} from 'lucide-react';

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

  const gruposEstimados =
    config.modoDivisao === 'por_quantidade_grupos'
      ? Math.max(1, Math.min(config.qtdGrupos, totalPresentes))
      : Math.max(1, Math.ceil(totalPresentes / Math.max(1, config.tamanhoGrupo)));

  const tamanhoEstimado =
    config.modoDivisao === 'por_quantidade_grupos'
      ? Math.ceil(totalPresentes / Math.max(1, gruposEstimados))
      : config.tamanhoGrupo;

  const ePossivelDuplas =
    tamanhoEstimado === 2 || (config.modoDivisao === 'por_tamanho_grupo' && config.tamanhoGrupo === 2);

  return (
    <div className="bg-white dark:bg-slate-800/80 p-5 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-6">
      {/* Título da Seção */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700/60">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100">
              Configurações do Sorteio
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha a quantidade de grupos, pessoas e regras especiais para os professores
            </p>
          </div>
        </div>

        <div className="hidden sm:block text-right">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Estimativa: ~{gruposEstimados} grupos de até {tamanhoEstimado} alunos
          </div>
          <div className="text-[11px] text-slate-400">
            Baseado nos {totalPresentes} alunos presentes
          </div>
        </div>
      </div>

      {/* Tipo de Divisão: Por Quantidade de Grupos OU Por Tamanho do Grupo */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Modo de Divisão dos Grupos
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleChange('modoDivisao', 'por_quantidade_grupos')}
            className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
              config.modoDivisao === 'por_quantidade_grupos'
                ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <div className={`p-2 rounded-xl mt-0.5 ${
              config.modoDivisao === 'por_quantidade_grupos'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}>
              <Grid className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-slate-100">
                Fixar Quantidade de Grupos
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Ex: Quero exatamente 4 grupos ou 6 grupos na sala.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleChange('modoDivisao', 'por_tamanho_grupo')}
            className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
              config.modoDivisao === 'por_tamanho_grupo'
                ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <div className={`p-2 rounded-xl mt-0.5 ${
              config.modoDivisao === 'por_tamanho_grupo'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}>
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-slate-100">
                Fixar Quantidade de Alunos por Grupo
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Ex: Duplas (2), Trios (3) ou 4 pessoas por grupo.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Controles de Quantidade */}
      <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
        {config.modoDivisao === 'por_quantidade_grupos' ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Quantidade de Grupos Desejada:
              </span>
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400 px-3 py-0.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                {config.qtdGrupos} {config.qtdGrupos === 1 ? 'Grupo' : 'Grupos'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="2"
                max={Math.max(2, Math.min(12, totalPresentes))}
                value={config.qtdGrupos}
                onChange={(e) => handleChange('qtdGrupos', Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>2 grupos</span>
              <span>{Math.max(2, Math.min(12, totalPresentes))} grupos</span>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Alunos por Grupo:
              </span>
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400 px-3 py-0.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                {config.tamanhoGrupo} {config.tamanhoGrupo === 2 ? 'Alunos (Duplas)' : config.tamanhoGrupo === 3 ? 'Alunos (Trios)' : 'Alunos'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="2"
                max={Math.max(2, Math.min(10, totalPresentes))}
                value={config.tamanhoGrupo}
                onChange={(e) => handleChange('tamanhoGrupo', Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>2 (Duplas)</span>
              <span>{Math.max(2, Math.min(10, totalPresentes))} alunos</span>
            </div>
          </div>
        )}
      </div>

      {/* Regras Especiais Solicitadas pelo Usuário */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Regras Especiais do Professor
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Regra Itamoji */}
          <label className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 transition-colors cursor-pointer flex items-start gap-3 bg-white dark:bg-slate-800">
            <input
              type="checkbox"
              checked={config.isolarItamoji}
              onChange={(e) => handleChange('isolarItamoji', e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-amber-600 focus:ring-amber-500 border-slate-300 dark:border-slate-600 cursor-pointer"
            />
            <div>
              <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-600" />
                Isolar Alunos de Itamoji
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Junta as pessoas de outra cidade (Itamoji) no mesmo grupo para facilitar reuniões e trabalhos fora da escola.
              </p>
            </div>
          </label>

          {/* Regra Meninas */}
          <label className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-pink-400 dark:hover:border-pink-500 transition-colors cursor-pointer flex items-start gap-3 bg-white dark:bg-slate-800">
            <input
              type="checkbox"
              checked={config.isolarMeninas}
              onChange={(e) => handleChange('isolarMeninas', e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 dark:border-slate-600 cursor-pointer"
            />
            <div>
              <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-pink-600 font-bold">👧</span>
                Separar Grupo Exclusivo de Meninas
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Cria um grupo formado apenas por alunas, se o professor preferir.
              </p>
            </div>
          </label>

          {/* Regra Equilíbrio de Gênero */}
          <label className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors cursor-pointer flex items-start gap-3 bg-white dark:bg-slate-800">
            <input
              type="checkbox"
              disabled={config.isolarMeninas}
              checked={config.equilibrarGenero && !config.isolarMeninas}
              onChange={(e) => handleChange('equilibrarGenero', e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-600 cursor-pointer disabled:opacity-50"
            />
            <div>
              <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                Equilibrar Meninos e Meninas
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Distribui garotos e garotas igualmente para não deixar nenhum grupo só com um único gênero.
              </p>
            </div>
          </label>

          {/* Regras para Duplas */}
          <div className={`p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 transition-opacity ${
            ePossivelDuplas ? 'opacity-100' : 'opacity-60'
          }`}>
            <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 mb-1">
              👥 Regras Específicas para Duplas:
            </div>
            <select
              value={config.regrasDuplas}
              onChange={(e) => handleChange('regrasDuplas', e.target.value as RegraDuplas)}
              className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200"
            >
              <option value="livre">Qualquer combinação (Livre)</option>
              <option value="mesmo_genero">Apenas mesmo gênero (Menino com Menino, Menina com Menina)</option>
              <option value="generos_opostos">Misto Obrigatório (1 Menino e 1 Menina)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ordem de Sorteio da Roleta */}
      <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
          <Disc className="w-3.5 h-3.5" /> Modo de Preenchimento da Roleta
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="radio"
              name="ordemRoleta"
              value="rodizio"
              checked={config.ordemRoleta === 'rodizio'}
              onChange={() => handleChange('ordemRoleta', 'rodizio')}
              className="text-indigo-600 focus:ring-indigo-500"
            />
            <div>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                1 de cada grupo por vez (Rodízio)
              </span>
              <p className="text-[11px] text-slate-400">Gira um para o Grupo 1, um para o Grupo 2...</p>
            </div>
          </label>

          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="radio"
              name="ordemRoleta"
              value="grupo_a_grupo"
              checked={config.ordemRoleta === 'grupo_a_grupo'}
              onChange={() => handleChange('ordemRoleta', 'grupo_a_grupo')}
              className="text-indigo-600 focus:ring-indigo-500"
            />
            <div>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Preencher grupo inteiro primeiro
              </span>
              <p className="text-[11px] text-slate-400">Gira todos do Grupo 1 antes de ir para o Grupo 2</p>
            </div>
          </label>
        </div>
      </div>

      {/* Botões de Ação para Sortear */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <button
          type="button"
          onClick={onSortearInstantaneo}
          disabled={totalPresentes === 0}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-sm sm:text-base text-indigo-700 dark:text-indigo-200 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 shadow-xs disabled:opacity-50 cursor-pointer transition-all active:scale-[0.99]"
        >
          <Shuffle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Sorteio Instantâneo (Aleatório)
        </button>

        <button
          type="button"
          onClick={onAbrirRoleta}
          disabled={totalPresentes === 0}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-sm sm:text-base text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/30 disabled:opacity-50 cursor-pointer transition-all active:scale-[0.99]"
        >
          <Disc className="w-5 h-5 animate-spin-slow" />
          Abrir Roleta Animada
        </button>
      </div>
    </div>
  );
};
