import React, { useState, useMemo } from 'react';
import type { Aluno } from '../types';
import { StudentCard } from './StudentCard';
import { StudentModal } from './StudentModal';
import { BulkImportModal } from './BulkImportModal';
import {
  UserPlus,
  FileText,
  RotateCcw,
  Search,
  CheckCheck,
  Users,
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

  // Toggle presença do aluno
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
      const atualizados = alunos.map((a) => (a.id === id ? { ...dados, id } : a));
      onAtualizarAlunos(atualizados);
    } else {
      const novoAluno: Aluno = {
        ...dados,
        id: `aluno-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      };
      onAtualizarAlunos([novoAluno, ...alunos]);
    }
  };

  // Remover aluno
  const handleDeletarAluno = (id: string) => {
    if (confirm('Deseja remover este aluno da lista?')) {
      onAtualizarAlunos(alunos.filter((a) => a.id !== id));
    }
  };

  const handleImportar = (novos: Aluno[]) => {
    onAtualizarAlunos(novos);
  };

  const handleMarcarTodosPresentes = () => {
    onAtualizarAlunos(alunos.map((a) => ({ ...a, presente: true })));
  };

  const handleRestaurarPadrao = () => {
    if (confirm('Restaurar os 24 alunos oficiais da turma Galileu?')) {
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

  // Alunos filtrados
  const alunosFiltrados = useMemo(() => {
    return alunos.filter((aluno) => {
      if (busca.trim()) {
        const termo = busca.toLowerCase();
        const bateuNome = aluno.nome.toLowerCase().includes(termo);
        const bateuCidade = aluno.cidade.toLowerCase().includes(termo);
        if (!bateuNome && !bateuCidade) return false;
      }

      if (filtro === 'presentes') return aluno.presente;
      if (filtro === 'faltantes') return !aluno.presente;
      if (filtro === 'itamoji') return aluno.cidade.toLowerCase() === 'itamoji';
      if (filtro === 'meninas') return aluno.genero === 'menina';
      if (filtro === 'meninos') return aluno.genero === 'menino';
      return true;
    });
  }, [alunos, busca, filtro]);

  return (
    <div className="space-y-4">
      {/* Barra de Filtros e Ações Limpa */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
        {/* Pílulas de filtro inteligentes e integradas com contadores */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
          <button
            type="button"
            onClick={() => setFiltro('todos')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
              filtro === 'todos'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 hover:border-slate-300'
            }`}
          >
            Todos ({stats.total})
          </button>

          <button
            type="button"
            onClick={() => setFiltro('presentes')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              filtro === 'presentes'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 hover:border-emerald-300'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Presentes ({stats.presentes})
          </button>

          {stats.faltantes > 0 && (
            <button
              type="button"
              onClick={() => setFiltro('faltantes')}
              className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                filtro === 'faltantes'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 hover:bg-red-50/50'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Faltaram ({stats.faltantes})
            </button>
          )}

          <button
            type="button"
            onClick={() => setFiltro('itamoji')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              filtro === 'itamoji'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 hover:border-amber-300'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Itamoji ({stats.itamoji})
          </button>

          <button
            type="button"
            onClick={() => setFiltro('meninas')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              filtro === 'meninas'
                ? 'bg-pink-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 hover:border-pink-300'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
            Meninas ({stats.meninas})
          </button>

          <button
            type="button"
            onClick={() => setFiltro('meninos')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              filtro === 'meninos'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 hover:border-sky-300'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            Meninos ({stats.meninos})
          </button>
        </div>

        {/* Busca e Ações Rápidas */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar aluno..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {stats.faltantes > 0 && (
            <button
              type="button"
              onClick={handleMarcarTodosPresentes}
              className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 hover:border-emerald-300 transition-colors text-xs font-medium flex items-center gap-1"
              title="Restaurar presença de todos"
            >
              <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Todos Presentes</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setAlunoEditando(null);
              setModalAlunoAberto(true);
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Adicionar</span>
          </button>

          <button
            type="button"
            onClick={() => setModalImportAberto(true)}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
            title="Importar lista colada"
          >
            <FileText className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleRestaurarPadrao}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
            title="Restaurar lista original da turma"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Grid de Alunos Limpo e Visualmente Confortável */}
      {alunosFiltrados.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          <Users className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Nenhum aluno encontrado para esse filtro.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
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
