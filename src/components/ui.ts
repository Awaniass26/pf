import type { Cat } from '../data'
/** Surface « verre » : bordure très fine + léger flou d'arrière-plan */
export const GLASS = 'border border-slate-200/80 bg-card/70 backdrop-blur-md dark:border-white/10'
/** Couleur d'accent discrète par domaine (classes écrites en entier pour Tailwind) */
export const CAT_UI: Record<Cat, { label: { fr: string; en: string }; dot: string; text: string; soft: string; hover: string }> = {
  ml: { label: { fr: 'IA & ML', en: 'AI & ML' }, dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400', soft: 'bg-emerald-500/10', hover: 'hover:border-emerald-500/60' },
  bi: { label: { fr: 'Data & BI', en: 'Data & BI' }, dot: 'bg-sky-500', text: 'text-sky-700 dark:text-sky-400', soft: 'bg-sky-500/10', hover: 'hover:border-sky-500/60' },
  fintech: { label: { fr: 'FinTech & Mobile Money', en: 'FinTech & Mobile Money' }, dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400', soft: 'bg-amber-500/10', hover: 'hover:border-amber-500/60' },
  dev: { label: { fr: 'Dev & API', en: 'Dev & API' }, dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-300', soft: 'bg-indigo-500/10', hover: 'hover:border-indigo-500/60' },
}
