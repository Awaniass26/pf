import { motion } from 'motion/react'
import { ArrowDown, Download } from 'lucide-react'
import { Github, Linkedin } from './Brand'
import { useT } from '../i18n'
import { LINKS } from '../data'
export default function Hero() {
  const t = useT()
  const b = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5'
  return (
    <section id="top" className="mx-auto grid min-h-[88vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.35fr_1fr]">
      <div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 text-xs uppercase tracking-[0.18em] text-em">Dakar, Sénégal · Master 2 Data &amp; IA</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[clamp(3.4rem,11vw,7.5rem)] leading-[0.95]">Awa<br /><span className="italic text-em">Niass</span></motion.h1>
        <p className="mt-6 font-display text-xl italic md:text-2xl">{t({ fr: 'Je transforme les données en enseignements, et les idées en solutions intelligentes.', en: 'I turn data into insights and ideas into intelligent solutions.' })}</p>
        <p className="mt-4 max-w-xl text-mut">{t({ fr: 'Business Intelligence, Data Analytics et Machine Learning : du nettoyage des données aux tableaux de bord, avec un goût pour les problèmes concrets.', en: 'Business Intelligence, Data Analytics and Machine Learning: from data cleaning to dashboards, with a taste for concrete problems.' })}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className={`${b} bg-em text-white`}><ArrowDown size={16} />{t({ fr: 'Explorer mes projets', en: 'Explore my work' })}</a>
          <a href={LINKS.cv} download className={`${b} border border-em text-em hover:bg-em hover:text-white`}><Download size={16} />{t({ fr: 'Télécharger mon CV', en: 'Download my CV' })}</a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={`${b} border border-line !px-3.5 hover:border-em hover:text-em`}><Github size={18} /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className={`${b} border border-line !px-3.5 hover:border-em hover:text-em`}><Linkedin size={18} /></a>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative mx-auto w-full max-w-sm">
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-full border-2 border-em" aria-hidden />
        <div className="absolute -inset-4 -z-10 rounded-full bg-em/10 blur-2xl" aria-hidden />
        <img src="/photo.jpg" alt={t({ fr: 'Portrait d’Awa Niass', en: 'Portrait of Awa Niass' })} width={600} height={600} fetchPriority="high" className="relative aspect-square w-full rounded-full object-cover ring-4 ring-card" />
      </motion.div>
    </section>
  )
}
