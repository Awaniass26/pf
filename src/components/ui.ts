import type { Cat } from '../data'
/** Surface « verre » : bordure rose très fine + léger flou d'arrière-plan */
export const GLASS = 'border border-line bg-card/80 backdrop-blur-md'
/** Couleur par domaine : rose (IA), améthyste (Data & BI), or (FinTech), indigo (Dev) */
export const CAT_UI: Record<Cat, { label: { fr: string; en: string }; dot: string; text: string; soft: string; hover: string }> = {
  ml: { label: { fr: 'IA & ML', en: 'AI & ML' }, dot: 'bg-rose-fill', text: 'text-rose', soft: 'bg-rose-soft', hover: 'hover:border-rose/60' },
  bi: { label: { fr: 'Data & BI', en: 'Data & BI' }, dot: 'bg-[#9333EA] dark:bg-[#C084FC]', text: 'text-[#9333EA] dark:text-[#C084FC]', soft: 'bg-[#9333EA]/10', hover: 'hover:border-[#9333EA]/60' },
  fintech: { label: { fr: 'FinTech & Mobile Money', en: 'FinTech & Mobile Money' }, dot: 'bg-[#D97706] dark:bg-[#FBBF24]', text: 'text-[#B45309] dark:text-[#FBBF24]', soft: 'bg-[#D97706]/10', hover: 'hover:border-[#D97706]/60' },
  dev: { label: { fr: 'Dev & API', en: 'Dev & API' }, dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-300', soft: 'bg-indigo-500/10', hover: 'hover:border-indigo-500/60' },
}
