import { createContext, useContext } from 'react'
export type Lang = 'fr' | 'en'
export type Bi = { fr: string; en: string }
export const LangCtx = createContext<Lang>('fr')
export const useLang = () => useContext(LangCtx)
/** Renvoie le texte dans la langue active */
export const useT = () => { const l = useLang(); return (b: Bi) => b[l] }
