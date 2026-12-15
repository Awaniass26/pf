import { useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useLang, type Lang } from '../i18n'
const items = [['samagarab', 'Sama Garab', 'Sama Garab'], ['agrinova', 'AgriNova', 'AgriNova'], ['projects', 'Projets', 'Projects'], ['skills', 'Compétences', 'Skills'], ['journey', 'Parcours', 'Journey'], ['contact', 'Contact', 'Contact']]
export default function Nav({ setLang }: { setLang: (l: Lang) => void }) {
  const lang = useLang(); const [open, setOpen] = useState(false)
  const toggleTheme = () => { const d = document.documentElement; const n = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = n; try { localStorage.setItem('theme', n) } catch { /* stockage indisponible */ } }
  const btn = 'rounded-full border border-line px-3 py-1.5 text-sm hover:border-em hover:text-em transition-colors'
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <nav aria-label="Navigation principale" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-display text-lg font-semibold">Awa Seyni Niass</a>
        <div className="hidden items-center gap-6 text-sm md:flex">
          {items.map(([id, fr, en]) => <a key={id} href={`#${id}`} className="text-mut hover:text-em transition-colors">{lang === 'fr' ? fr : en}</a>)}
          <button className={btn} onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} aria-label="Changer de langue / Switch language">{lang === 'fr' ? 'EN' : 'FR'}</button>
          <button className={btn} onClick={toggleTheme} aria-label="Changer de thème / Toggle theme"><Sun size={15} className="hidden dark:block" /><Moon size={15} className="dark:hidden" /></button>
        </div>
        <button className={`${btn} md:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mm" aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </nav>
      {open && <div id="mm" className="flex flex-col gap-4 border-t border-line px-5 py-5 md:hidden">
        {items.map(([id, fr, en]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-lg">{lang === 'fr' ? fr : en}</a>)}
        <div className="flex gap-3"><button className={btn} onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>{lang === 'fr' ? 'English' : 'Français'}</button><button className={btn} onClick={toggleTheme}>Thème / Theme</button></div>
      </div>}
    </header>
  )
}
