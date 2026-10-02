export interface CorGrupoDef {
  nome: string;
  badge: string;
  border: string;
  borderFocus: string;
  headerBg: string;
  pillBg: string;
  textAccent: string;
  bgLight: string;
  hex: string;
}

export const CORES_GRUPOS: CorGrupoDef[] = [
  {
    nome: 'Azul',
    badge: 'bg-blue-600 text-white',
    border: 'border-blue-300 dark:border-blue-700/70',
    borderFocus: 'border-blue-500 ring-4 ring-blue-500/20 shadow-blue-500/10 shadow-lg',
    headerBg: 'bg-blue-50 dark:bg-blue-950/50 border-b border-blue-100 dark:border-blue-900/50',
    pillBg: 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-200',
    textAccent: 'text-blue-700 dark:text-blue-300',
    bgLight: 'bg-blue-50/40 dark:bg-blue-950/20',
    hex: '#3b82f6',
  },
  {
    nome: 'Esmeralda',
    badge: 'bg-emerald-600 text-white',
    border: 'border-emerald-300 dark:border-emerald-700/70',
    borderFocus: 'border-emerald-500 ring-4 ring-emerald-500/20 shadow-emerald-500/10 shadow-lg',
    headerBg: 'bg-emerald-50 dark:bg-emerald-950/50 border-b border-emerald-100 dark:border-emerald-900/50',
    pillBg: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-200',
    textAccent: 'text-emerald-700 dark:text-emerald-300',
    bgLight: 'bg-emerald-50/40 dark:bg-emerald-950/20',
    hex: '#10b981',
  },
  {
    nome: 'Roxo',
    badge: 'bg-purple-600 text-white',
    border: 'border-purple-300 dark:border-purple-700/70',
    borderFocus: 'border-purple-500 ring-4 ring-purple-500/20 shadow-purple-500/10 shadow-lg',
    headerBg: 'bg-purple-50 dark:bg-purple-950/50 border-b border-purple-100 dark:border-purple-900/50',
    pillBg: 'bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-200',
    textAccent: 'text-purple-700 dark:text-purple-300',
    bgLight: 'bg-purple-50/40 dark:bg-purple-950/20',
    hex: '#8b5cf6',
  },
  {
    nome: 'Âmbar',
    badge: 'bg-amber-500 text-white',
    border: 'border-amber-300 dark:border-amber-700/70',
    borderFocus: 'border-amber-500 ring-4 ring-amber-500/20 shadow-amber-500/10 shadow-lg',
    headerBg: 'bg-amber-50 dark:bg-amber-950/50 border-b border-amber-100 dark:border-amber-900/50',
    pillBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200',
    textAccent: 'text-amber-700 dark:text-amber-300',
    bgLight: 'bg-amber-50/40 dark:bg-amber-950/20',
    hex: '#f59e0b',
  },
  {
    nome: 'Rosa',
    badge: 'bg-pink-600 text-white',
    border: 'border-pink-300 dark:border-pink-700/70',
    borderFocus: 'border-pink-500 ring-4 ring-pink-500/20 shadow-pink-500/10 shadow-lg',
    headerBg: 'bg-pink-50 dark:bg-pink-950/50 border-b border-pink-100 dark:border-pink-900/50',
    pillBg: 'bg-pink-100 dark:bg-pink-900/60 text-pink-700 dark:text-pink-200',
    textAccent: 'text-pink-700 dark:text-pink-300',
    bgLight: 'bg-pink-50/40 dark:bg-pink-950/20',
    hex: '#ec4899',
  },
  {
    nome: 'Ciano',
    badge: 'bg-cyan-600 text-white',
    border: 'border-cyan-300 dark:border-cyan-700/70',
    borderFocus: 'border-cyan-500 ring-4 ring-cyan-500/20 shadow-cyan-500/10 shadow-lg',
    headerBg: 'bg-cyan-50 dark:bg-cyan-950/50 border-b border-cyan-100 dark:border-cyan-900/50',
    pillBg: 'bg-cyan-100 dark:bg-cyan-900/60 text-cyan-700 dark:text-cyan-200',
    textAccent: 'text-cyan-700 dark:text-cyan-300',
    bgLight: 'bg-cyan-50/40 dark:bg-cyan-950/20',
    hex: '#06b6d4',
  },
  {
    nome: 'Laranja',
    badge: 'bg-orange-600 text-white',
    border: 'border-orange-300 dark:border-orange-700/70',
    borderFocus: 'border-orange-500 ring-4 ring-orange-500/20 shadow-orange-500/10 shadow-lg',
    headerBg: 'bg-orange-50 dark:bg-orange-950/50 border-b border-orange-100 dark:border-orange-900/50',
    pillBg: 'bg-orange-100 dark:bg-orange-900/60 text-orange-700 dark:text-orange-200',
    textAccent: 'text-orange-700 dark:text-orange-300',
    bgLight: 'bg-orange-50/40 dark:bg-orange-950/20',
    hex: '#f97316',
  },
  {
    nome: 'Índigo',
    badge: 'bg-indigo-600 text-white',
    border: 'border-indigo-300 dark:border-indigo-700/70',
    borderFocus: 'border-indigo-500 ring-4 ring-indigo-500/20 shadow-indigo-500/10 shadow-lg',
    headerBg: 'bg-indigo-50 dark:bg-indigo-950/50 border-b border-indigo-100 dark:border-indigo-900/50',
    pillBg: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-200',
    textAccent: 'text-indigo-700 dark:text-indigo-300',
    bgLight: 'bg-indigo-50/40 dark:bg-indigo-950/20',
    hex: '#6366f1',
  },
  {
    nome: 'Teal',
    badge: 'bg-teal-600 text-white',
    border: 'border-teal-300 dark:border-teal-700/70',
    borderFocus: 'border-teal-500 ring-4 ring-teal-500/20 shadow-teal-500/10 shadow-lg',
    headerBg: 'bg-teal-50 dark:bg-teal-950/50 border-b border-teal-100 dark:border-teal-900/50',
    pillBg: 'bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-200',
    textAccent: 'text-teal-700 dark:text-teal-300',
    bgLight: 'bg-teal-50/40 dark:bg-teal-950/20',
    hex: '#14b8a6',
  },
  {
    nome: 'Rose',
    badge: 'bg-rose-600 text-white',
    border: 'border-rose-300 dark:border-rose-700/70',
    borderFocus: 'border-rose-500 ring-4 ring-rose-500/20 shadow-rose-500/10 shadow-lg',
    headerBg: 'bg-rose-50 dark:bg-rose-950/50 border-b border-rose-100 dark:border-rose-900/50',
    pillBg: 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-200',
    textAccent: 'text-rose-700 dark:text-rose-300',
    bgLight: 'bg-rose-50/40 dark:bg-rose-950/20',
    hex: '#f43f5e',
  },
  {
    nome: 'Violeta',
    badge: 'bg-violet-600 text-white',
    border: 'border-violet-300 dark:border-violet-700/70',
    borderFocus: 'border-violet-500 ring-4 ring-violet-500/20 shadow-violet-500/10 shadow-lg',
    headerBg: 'bg-violet-50 dark:bg-violet-950/50 border-b border-violet-100 dark:border-violet-900/50',
    pillBg: 'bg-violet-100 dark:bg-violet-900/60 text-violet-700 dark:text-violet-200',
    textAccent: 'text-violet-700 dark:text-violet-300',
    bgLight: 'bg-violet-50/40 dark:bg-violet-950/20',
    hex: '#7c3aed',
  },
  {
    nome: 'Lima',
    badge: 'bg-lime-600 text-white',
    border: 'border-lime-300 dark:border-lime-700/70',
    borderFocus: 'border-lime-500 ring-4 ring-lime-500/20 shadow-lime-500/10 shadow-lg',
    headerBg: 'bg-lime-50 dark:bg-lime-950/50 border-b border-lime-100 dark:border-lime-900/50',
    pillBg: 'bg-lime-100 dark:bg-lime-900/60 text-lime-800 dark:text-lime-200',
    textAccent: 'text-lime-700 dark:text-lime-300',
    bgLight: 'bg-lime-50/40 dark:bg-lime-950/20',
    hex: '#65a30d',
  },
];

export function obterCorGrupo(indiceOuId: number): CorGrupoDef {
  const indiceReal = Math.abs(indiceOuId - 1) % CORES_GRUPOS.length;
  return CORES_GRUPOS[indiceReal];
}
