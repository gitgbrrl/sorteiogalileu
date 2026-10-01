import { useState, useEffect } from 'react';
import type { Aluno, ConfiguracaoSorteio, Grupo } from './types';
import {
  carregarAlunos,
  salvarAlunos,
  carregarConfiguracao,
  salvarConfiguracao,
  carregarTema,
  salvarTema,
  CONFIG_PADRAO,
} from './utils/storage';
import { sortearGrupos, gerarSequenciaRoleta } from './utils/sorter';
import { Header } from './components/Header';
import { StudentManager } from './components/StudentManager';
import { SortSettings } from './components/SortSettings';
import { ResultsView } from './components/ResultsView';
import { RouletteModal } from './components/RouletteModal';
import { SettingsModal } from './components/SettingsModal';
import confetti from 'canvas-confetti';

export function App() {
  // Estados principais
  const [alunos, setAlunos] = useState<Aluno[]>(carregarAlunos);
  const [config, setConfig] = useState<ConfiguracaoSorteio>(carregarConfiguracao);
  const [tema, setTema] = useState<'light' | 'dark'>(carregarTema);
  const [abaAtiva, setAbaAtiva] = useState<'alunos' | 'config' | 'resultado'>('alunos');

  // Estados de resultado
  const [grupos, setGrupos] = useState<Grupo[]>([]);
  const [dataHoraSorteio, setDataHoraSorteio] = useState<string>('');

  // Estados dos modais
  const [modalRoletaAberto, setModalRoletaAberto] = useState(false);
  const [passosRoleta, setPassosRoleta] = useState<ReturnType<typeof gerarSequenciaRoleta>>([]);
  const [gruposPreRoleta, setGruposPreRoleta] = useState<Grupo[]>([]);
  const [modalConfigAberto, setModalConfigAberto] = useState(false);

  // Efeito para aplicar tema escuro/claro no elemento HTML
  useEffect(() => {
    const root = document.documentElement;
    if (tema === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    salvarTema(tema);
  }, [tema]);

  // Persistir alunos e configuração quando mudarem
  const handleAtualizarAlunos = (novosAlunos: Aluno[]) => {
    setAlunos(novosAlunos);
    salvarAlunos(novosAlunos);
  };

  const handleAtualizarConfig = (novaConfig: ConfiguracaoSorteio) => {
    setConfig(novaConfig);
    salvarConfiguracao(novaConfig);
  };

  const handleMudarTema = (novoTema: 'light' | 'dark') => {
    setTema(novoTema);
  };

  const handleRestaurarConfiguracoes = () => {
    setConfig(CONFIG_PADRAO);
    salvarConfiguracao(CONFIG_PADRAO);
  };

  const alunosPresentes = alunos.filter((a) => a.presente);

  // Realizar Sorteio Instantâneo
  const handleSortearInstantaneo = () => {
    if (alunosPresentes.length === 0) {
      alert('Não há alunos presentes marcados para o sorteio! Clique nos nomes para torná-los presentes.');
      return;
    }

    const resultado = sortearGrupos(alunos, config);
    setGrupos(resultado.grupos);
    setDataHoraSorteio(resultado.dataHora);
    setAbaAtiva('resultado');

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  // Abrir Sorteio com Roleta Animada
  const handleAbrirRoleta = () => {
    if (alunosPresentes.length === 0) {
      alert('Não há alunos presentes para a roleta! Marque pelo menos um aluno como presente.');
      return;
    }

    // Calcula os grupos finais planejados
    const resultado = sortearGrupos(alunos, config);
    // Gera a sequência de sorteio passo a passo
    const passos = gerarSequenciaRoleta(resultado.grupos, config.ordemRoleta);

    setGruposPreRoleta(resultado.grupos);
    setPassosRoleta(passos);
    setModalRoletaAberto(true);
  };

  // Finalização da Roleta
  const handleFinalizarRoleta = (gruposFinais: Grupo[]) => {
    setGrupos(gruposFinais);
    setDataHoraSorteio(new Date().toLocaleString('pt-BR'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      {/* Barra de Navegação Superior */}
      <Header
        abaAtiva={abaAtiva}
        onMudarAba={setAbaAtiva}
        totalPresentes={alunosPresentes.length}
        totalGrupos={grupos.length}
        onAbrirConfiguracoes={() => setModalConfigAberto(true)}
      />

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {abaAtiva === 'alunos' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Lista de Alunos da Turma
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Clique no nome do aluno para marcar falta temporária (o nome ficará riscado em vermelho e ele não entrará no sorteio).
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAbaAtiva('config')}
                className="self-start sm:self-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
              >
                Prosseguir para Configurar Grupos →
              </button>
            </div>

            <StudentManager
              alunos={alunos}
              onAtualizarAlunos={handleAtualizarAlunos}
            />
          </div>
        )}

        {abaAtiva === 'config' && (
          <div className="space-y-6">
            <SortSettings
              config={config}
              onChangeConfig={handleAtualizarConfig}
              totalPresentes={alunosPresentes.length}
              onSortearInstantaneo={handleSortearInstantaneo}
              onAbrirRoleta={handleAbrirRoleta}
            />

            {grupos.length > 0 && (
              <div className="pt-4">
                <ResultsView
                  grupos={grupos}
                  dataHora={dataHoraSorteio}
                  onSortearNovamente={handleSortearInstantaneo}
                  onAbrirRoleta={handleAbrirRoleta}
                  onAtualizarGrupos={setGrupos}
                />
              </div>
            )}
          </div>
        )}

        {abaAtiva === 'resultado' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Grupos Formados
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Confira abaixo a divisão dos alunos. Você pode copiar direto para o WhatsApp da sala ou imprimir.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAbaAtiva('config')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                ← Alterar Regras
              </button>
            </div>

            <ResultsView
              grupos={grupos}
              dataHora={dataHoraSorteio}
              onSortearNovamente={handleSortearInstantaneo}
              onAbrirRoleta={handleAbrirRoleta}
              onAtualizarGrupos={setGrupos}
            />
          </div>
        )}
      </main>

      {/* Rodapé */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>
          <strong>Sorteador Galileu</strong> — Feito para facilitar a divisão de grupos e dinâmicas de sala de aula.
        </p>
      </footer>

      {/* Modal da Roleta Animada */}
      <RouletteModal
        isOpen={modalRoletaAberto}
        onClose={() => {
          setModalRoletaAberto(false);
          setAbaAtiva('resultado');
        }}
        passos={passosRoleta}
        gruposIniciais={gruposPreRoleta}
        ordemRoleta={config.ordemRoleta}
        onFinalizarSorteio={handleFinalizarRoleta}
      />

      {/* Modal de Configurações e Tema */}
      <SettingsModal
        isOpen={modalConfigAberto}
        onClose={() => setModalConfigAberto(false)}
        tema={tema}
        onMudarTema={handleMudarTema}
        onRestaurarConfiguracoes={handleRestaurarConfiguracoes}
      />
    </div>
  );
}

export default App;
