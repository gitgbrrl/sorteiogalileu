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
  UserX,
} from 'lucide-react';
import { ALUNOS_PADRAO } from '../data/initialStudents';

interface StudentManagerProps {
  alunos: Aluno[];
  onAtualizarAlunos: (alunos: Aluno[]) => void;
  totalParesIncompativeis?: number;
  onAbrirIncompativeis?: () => void;
}

export const StudentManager: React.FC<StudentManagerProps> = ({
  alunos,
  onAtualizarAlunos,
  totalParesIncompativeis = 0,
  onAbrirIncompativeis,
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
      {/* Barra de Busca, Ações e Filtros */}
      <div className="space-y-3 pt-1">
        {/* Linha 1: Busca e Ações Rápidas */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar aluno por nome ou cidade..."
              className="w-full pl-9 pr-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {stats.faltantes > 0 && (
              <button
                type="button"
                onClick={handleMarcarTodosPresentes}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:border-emerald-300 transition-colors text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
                title="Restaurar presença de todos"
              >
                <CheckCheck className="w-4 h-4 text-emerald-500" />
                <span>Todos Presentes</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setAlunoEditando(null);
                setModalAlunoAberto(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm shrink-0"
            >
              <UserPlus className="w-4 h-4" />
              <span>Adicionar</span>
            </button>

            {onAbrirIncompativeis && (
              <button
                type="button"
                onClick={onAbrirIncompativeis}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  totalParesIncompativeis > 0
                    ? 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                }`}
                title="Configurar alunos que não podem sentar juntos"
              >
                <UserX className="w-4 h-4 text-red-500" />
                <span className="hidden sm:inline">Não Sentar Juntos</span>
                {totalParesIncompativeis > 0 && (
                  <span className="text-[11px] font-bold px-1.5 py-0.2 rounded-full bg-red-600 text-white">
                    {totalParesIncompativeis}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setModalImportAberto(true)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer shadow-xs shrink-0"
              title="Importar lista colada"
            >
              <FileText className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleRestaurarPadrao}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer shadow-xs shrink-0"
              title="Restaurar lista original da turma"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Linha 2: Trilhas de Filtros com Scroll Minimalista Horizontal */}
        <div className="w-full overflow-x-auto pb-2.5 pt-0.5 scrollbar-minimal min-w-0">
          <div className="flex items-center gap-2 text-sm min-w-max">
            <button
              type="button"
              onClick={() => setFiltro('todos')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                filtro === 'todos'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              Todos ({stats.total})
            </button>

            <button
              type="button"
              onClick={() => setFiltro('presentes')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0 ${
                filtro === 'presentes'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Presentes ({stats.presentes})
            </button>

            {stats.faltantes > 0 && (
              <button
                type="button"
                onClick={() => setFiltro('faltantes')}
                className={`px-3.5 py-2 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  filtro === 'faltantes'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 hover:bg-red-50/50'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Faltaram ({stats.faltantes})
              </button>
            )}

            <button
              type="button"
              onClick={() => setFiltro('itamoji')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0 ${
                filtro === 'itamoji'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-amber-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Itamoji ({stats.itamoji})
            </button>

            <button
              type="button"
              onClick={() => setFiltro('meninas')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0 ${
                filtro === 'meninas'
                  ? 'bg-pink-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-pink-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-pink-400" />
              Meninas ({stats.meninas})
            </button>

            <button
              type="button"
              onClick={() => setFiltro('meninos')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0 ${
                filtro === 'meninos'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Meninos ({stats.meninos})
            </button>
          </div>
        </div>
      </div>

      {/* Grid de Alunos */}
      {alunosFiltrados.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-800/40 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
          <Users className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Nenhum aluno encontrado para esse filtro.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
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
