import { useState, useEffect } from 'react';
import type { Aluno, ConfiguracaoSorteio, Grupo, ParIncompativel } from './types';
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
import { IncompatibilitiesModal } from './components/IncompatibilitiesModal';
import confetti from 'canvas-confetti';

export function App() {
  const [alunos, setAlunos] = useState<Aluno[]>(carregarAlunos);
  const [config, setConfig] = useState<ConfiguracaoSorteio>(carregarConfiguracao);
  const [tema, setTema] = useState<'light' | 'dark'>(carregarTema);
  const [abaAtiva, setAbaAtiva] = useState<'alunos' | 'config' | 'resultado'>('alunos');

  const [grupos, setGrupos] = useState<Grupo[]>([]);
  const [dataHoraSorteio, setDataHoraSorteio] = useState<string>('');

  const [modalRoletaAberto, setModalRoletaAberto] = useState(false);
  const [passosRoleta, setPassosRoleta] = useState<ReturnType<typeof gerarSequenciaRoleta>>([]);
  const [gruposPreRoleta, setGruposPreRoleta] = useState<Grupo[]>([]);
  const [modalConfigAberto, setModalConfigAberto] = useState(false);
  const [modalIncompativeisAberto, setModalIncompativeisAberto] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (tema === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    salvarTema(tema);
  }, [tema]);

  const handleAtualizarAlunos = (novosAlunos: Aluno[]) => {
    setAlunos(novosAlunos);
    salvarAlunos(novosAlunos);
  };

  const handleAtualizarConfig = (novaConfig: ConfiguracaoSorteio) => {
    setConfig(novaConfig);
    salvarConfiguracao(novaConfig);
  };

  const handleAtualizarParesIncompativeis = (novosPares: ParIncompativel[]) => {
    handleAtualizarConfig({
      ...config,
      paresIncompativeis: novosPares,
    });
  };

  const handleMudarTema = (novoTema: 'light' | 'dark') => {
    setTema(novoTema);
  };

  const handleRestaurarConfiguracoes = () => {
    setConfig(CONFIG_PADRAO);
    salvarConfiguracao(CONFIG_PADRAO);
  };

  const alunosPresentes = alunos.filter((a) => a.presente);

  const handleSortearInstantaneo = () => {
    if (alunosPresentes.length === 0) {
      alert('Não há alunos presentes para o sorteio! Clique em um aluno para torná-lo presente.');
      return;
    }

    const resultado = sortearGrupos(alunos, config);
    setGrupos(resultado.grupos);
    setDataHoraSorteio(resultado.dataHora);
    setAbaAtiva('resultado');

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  const handleAbrirRoleta = () => {
    if (alunosPresentes.length === 0) {
      alert('Não há alunos presentes para o sorteio!');
      return;
    }

    const resultado = sortearGrupos(alunos, config);
    const passos = gerarSequenciaRoleta(resultado.grupos, config.ordemRoleta);

    setGruposPreRoleta(resultado.grupos);
    setPassosRoleta(passos);
    setModalRoletaAberto(true);
  };

  const handleFinalizarRoleta = (gruposFinais: Grupo[]) => {
    setGrupos(gruposFinais);
    setDataHoraSorteio(new Date().toLocaleString('pt-BR'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-150">
      <Header
        abaAtiva={abaAtiva}
        onMudarAba={setAbaAtiva}
        totalPresentes={alunosPresentes.length}
        totalGrupos={grupos.length}
        onAbrirConfiguracoes={() => setModalConfigAberto(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
        {abaAtiva === 'alunos' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">
                  Presença da Turma
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Clique no nome do aluno para marcar falta temporária (riscado em vermelho).
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAbaAtiva('config')}
                className="px-4 py-2.5 rounded-xl font-bold text-sm bg-indigo-600 text-white hover:bg-indigo-700 transition-all cursor-pointer shadow-sm self-start sm:self-auto"
              >
                Configurar Sorteio →
              </button>
            </div>

            <StudentManager
              alunos={alunos}
              onAtualizarAlunos={handleAtualizarAlunos}
              totalParesIncompativeis={config.paresIncompativeis?.length || 0}
              onAbrirIncompativeis={() => setModalIncompativeisAberto(true)}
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
              onAbrirIncompativeis={() => setModalIncompativeisAberto(true)}
            />

            {grupos.length > 0 && (
              <div className="pt-2">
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
          <div className="space-y-3">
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

      <RouletteModal
        isOpen={modalRoletaAberto}
        onClose={() => {
          setModalRoletaAberto(false);
          setAbaAtiva('resultado');
        }}
        passos={passosRoleta}
        gruposIniciais={gruposPreRoleta}
        ordemRoleta={config.ordemRoleta}
        velocidadeRoleta={config.velocidadeRoleta}
        onFinalizarSorteio={handleFinalizarRoleta}
      />

      <SettingsModal
        isOpen={modalConfigAberto}
        onClose={() => setModalConfigAberto(false)}
        tema={tema}
        onMudarTema={handleMudarTema}
        velocidadeRoleta={config.velocidadeRoleta}
        onMudarVelocidadeRoleta={(velocidade) =>
          handleAtualizarConfig({ ...config, velocidadeRoleta: velocidade })
        }
        onRestaurarConfiguracoes={handleRestaurarConfiguracoes}
      />

      <IncompatibilitiesModal
        isOpen={modalIncompativeisAberto}
        onClose={() => setModalIncompativeisAberto(false)}
        alunos={alunos}
        pares={config.paresIncompativeis || []}
        onAtualizarPares={handleAtualizarParesIncompativeis}
      />
    </div>
  );
}

export default App;
