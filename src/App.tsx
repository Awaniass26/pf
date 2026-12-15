import { useEffect, useState } from 'react'
import { LangCtx, type Lang } from './i18n'
import Nav from './components/Nav'
import Hero from './components/Hero'
import SamaGarab from './components/SamaGarab'
import AgriNova from './components/AgriNova'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Contact from './components/Contact'
export default function App() {
  const [lang, setLang] = useState<Lang>(() => (navigator.language.startsWith('en') ? 'en' : 'fr'))
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return (
    <LangCtx.Provider value={lang}>
      <Nav setLang={setLang} />
      <main><Hero /><SamaGarab /><AgriNova /><Projects /><Skills /><Journey /><Contact /></main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-mut">© 2026 Awa Seyni Niass · Dakar</footer>
    </LangCtx.Provider>
  )
}
