import React, { useState, useMemo } from 'react';
import type { Aluno } from '../types';
import { StudentCard } from './StudentCard';
import { StudentModal } from './StudentModal';
import { BulkImportModal } from './BulkImportModal';
import {
  Users,
  UserPlus,
  FileSpreadsheet,
  RotateCcw,
  Search,
  CheckCheck,
  Sparkles,
} from 'lucide-react';
import { ALUNOS_PADRAO } from '../data/initialStudents';

interface StudentManagerProps {
  alunos: Aluno[];
  onAtualizarAlunos: (alunos: Aluno[]) => void;
}

export const StudentManager: React.FC<StudentManagerProps> = ({
  alunos,
  onAtualizarAlunos,
}) => {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<'todos' | 'presentes' | 'faltantes' | 'itamoji' | 'meninas' | 'meninos'>('todos');
  const [modalAlunoAberto, setModalAlunoAberto] = useState(false);
  const [alunoEditando, setAlunoEditando] = useState<Aluno | null>(null);
  const [modalImportAberto, setModalImportAberto] = useState(false);

  // Toggle presença do aluno (clique para riscar de vermelho)
  const handleTogglePresenca = (id: string) => {
    const atualizados = alunos.map((aluno) => {
      if (aluno.id === id) {
        return { ...aluno, presente: !aluno.presente };
      }
      return aluno;
    });
    onAtualizarAlunos(atualizados);
  };

  // Salvar novo aluno ou edição
  const handleSalvarAluno = (dados: Omit<Aluno, 'id'>, id?: string) => {
    if (id) {
      // Edição
      const atualizados = alunos.map((a) => (a.id === id ? { ...dados, id } : a));
      onAtualizarAlunos(atualizados);
    } else {
      // Criação
      const novoAluno: Aluno = {
        ...dados,
        id: `aluno-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      };
      onAtualizarAlunos([novoAluno, ...alunos]);
    }
  };

  // Remover aluno
  const handleDeletarAluno = (id: string) => {
    if (confirm('Tem certeza que deseja remover este aluno da lista?')) {
      onAtualizarAlunos(alunos.filter((a) => a.id !== id));
    }
  };

  // Importar novos alunos
  const handleImportar = (novos: Aluno[]) => {
    onAtualizarAlunos(novos);
  };

  // Marcar todos como presentes
  const handleMarcarTodosPresentes = () => {
    onAtualizarAlunos(alunos.map((a) => ({ ...a, presente: true })));
  };

  // Restaurar lista inicial de exemplo
  const handleRestaurarPadrao = () => {
    if (confirm('Deseja restaurar a lista padrão de estudantes? Isso sobrescreverá as alterações atuais.')) {
      onAtualizarAlunos(ALUNOS_PADRAO);
    }
  };

  // Estatísticas calculadas
  const stats = useMemo(() => {
    const total = alunos.length;
    const presentes = alunos.filter((a) => a.presente).length;
    const faltantes = total - presentes;
    const itamoji = alunos.filter((a) => a.presente && a.cidade.toLowerCase() === 'itamoji').length;
    const meninas = alunos.filter((a) => a.presente && a.genero === 'menina').length;
    const meninos = alunos.filter((a) => a.presente && a.genero === 'menino').length;
    return { total, presentes, faltantes, itamoji, meninas, meninos };
  }, [alunos]);

  // Alunos filtrados pela busca e tag
  const alunosFiltrados = useMemo(() => {
    return alunos.filter((aluno) => {
      // Busca por nome
      if (busca.trim()) {
        const termo = busca.toLowerCase();
        const bateuNome = aluno.nome.toLowerCase().includes(termo);
        const bateuCidade = aluno.cidade.toLowerCase().includes(termo);
        if (!bateuNome && !bateuCidade) return false;
      }

      // Filtro por categoria
      if (filtro === 'presentes') return aluno.presente;
      if (filtro === 'faltantes') return !aluno.presente;
      if (filtro === 'itamoji') return aluno.cidade.toLowerCase() === 'itamoji';
      if (filtro === 'meninas') return aluno.genero === 'menina';
      if (filtro === 'meninos') return aluno.genero === 'menino';
      return true;
    });
  }, [alunos, busca, filtro]);

  return (
    <div className="space-y-5">
      {/* Cards de Resumo e Estatísticas */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Total de Alunos</div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{stats.total}</div>
        </div>
        <div className="bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 rounded-2xl border border-emerald-200/80 dark:border-emerald-800/50 shadow-xs">
          <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Presentes (Para Sorteio)</div>
          <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300 mt-1">{stats.presentes}</div>
        </div>
        <div className="bg-red-50/70 dark:bg-red-950/30 p-3.5 rounded-2xl border border-red-200/80 dark:border-red-800/50 shadow-xs">
          <div className="text-xs font-medium text-red-700 dark:text-red-400">Faltantes (Riscados)</div>
          <div className="text-2xl font-bold text-red-700 dark:text-red-300 mt-1">{stats.faltantes}</div>
        </div>
        <div className="bg-pink-50/70 dark:bg-pink-950/30 p-3.5 rounded-2xl border border-pink-200/80 dark:border-pink-800/50 shadow-xs">
          <div className="text-xs font-medium text-pink-700 dark:text-pink-400">Meninas Presentes</div>
          <div className="text-2xl font-bold text-pink-700 dark:text-pink-300 mt-1">{stats.meninas}</div>
        </div>
        <div className="bg-blue-50/70 dark:bg-blue-950/30 p-3.5 rounded-2xl border border-blue-200/80 dark:border-blue-800/50 shadow-xs">
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">Meninos Presentes</div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">{stats.meninos}</div>
        </div>
        <div className="bg-amber-50/70 dark:bg-amber-950/30 p-3.5 rounded-2xl border border-amber-200/80 dark:border-amber-800/50 shadow-xs">
          <div className="text-xs font-medium text-amber-700 dark:text-amber-400">Itamoji Presentes</div>
          <div className="text-2xl font-bold text-amber-700 dark:text-amber-300 mt-1">{stats.itamoji}</div>
        </div>
      </div>

      {/* Barra de Ações: Busca, Filtros e Botões */}
      <div className="bg-white dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Campo de Busca */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Pesquisar por nome ou cidade..."
              className="w-full pl-9 pr-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Botões de Ação */}
          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={handleMarcarTodosPresentes}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
              title="Marcar todos como presentes"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Todos Presentes
            </button>
            <button
              type="button"
              onClick={() => {
                setAlunoEditando(null);
                setModalAlunoAberto(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/30 transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Novo Aluno
            </button>
            <button
              type="button"
              onClick={() => setModalImportAberto(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              title="Colar lista de nomes da turma de uma vez"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Colar Lista
            </button>
            <button
              type="button"
              onClick={handleRestaurarPadrao}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors"
              title="Restaurar lista de exemplo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Filtros em Pílulas */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-400 font-medium mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Filtrar:
          </span>
          {[
            { id: 'todos', label: `Todos (${alunos.length})` },
            { id: 'presentes', label: `Presentes (${stats.presentes})` },
            { id: 'faltantes', label: `Faltantes (${stats.faltantes})` },
            { id: 'meninas', label: 'Meninas' },
            { id: 'meninos', label: 'Meninos' },
            { id: 'itamoji', label: 'Itamoji' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFiltro(tab.id as typeof filtro)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer whitespace-nowrap ${
                filtro === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dica amigável */}
      <div className="bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs text-indigo-900 dark:text-indigo-200">
        <span>
          💡 <strong>Dica rápida:</strong> Basta <strong>clicar no nome do aluno</strong> para marcá-lo como faltante (o nome ficará riscado em vermelho). Alunos riscados são desconsiderados do sorteio automaticamente!
        </span>
        <span className="font-semibold hidden sm:inline">
          {stats.presentes} aptos para sorteio
        </span>
      </div>

      {/* Grid de Alunos */}
      {alunosFiltrados.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
          <Users className="w-10 h-10 text-slate-400 mx-auto mb-2 opacity-50" />
          <h4 className="font-medium text-slate-700 dark:text-slate-300 text-sm">Nenhum aluno encontrado</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tente ajustar os filtros de busca ou adicione novos alunos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {alunosFiltrados.map((aluno) => (
            <StudentCard
              key={aluno.id}
              aluno={aluno}
              onTogglePresenca={handleTogglePresenca}
              onEdit={(a) => {
                setAlunoEditando(a);
                setModalAlunoAberto(true);
              }}
              onDelete={handleDeletarAluno}
            />
          ))}
        </div>
      )}

      {/* Modais */}
      <StudentModal
        isOpen={modalAlunoAberto}
        onClose={() => {
          setModalAlunoAberto(false);
          setAlunoEditando(null);
        }}
        onSave={handleSalvarAluno}
        alunoParaEditar={alunoEditando}
      />

      <BulkImportModal
        isOpen={modalImportAberto}
        onClose={() => setModalImportAberto(false)}
        onImport={handleImportar}
      />
    </div>
  );
};
