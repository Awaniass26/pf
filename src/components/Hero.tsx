import { motion } from 'motion/react'
import { ArrowDown, Download } from 'lucide-react'
import { Github, Linkedin } from './Brand'
import { useT } from '../i18n'
import { LINKS } from '../data'
export default function Hero() {
  const t = useT()
  const b = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5'
  return (
    <section id="top" className="mx-auto grid min-h-[86vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.35fr_1fr]">
      <div>
        {/* Badge de disponibilité discret, point vert animé */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-card/70 px-3 py-1.5 text-xs text-mut backdrop-blur-md dark:border-white/10">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
          {t({ fr: 'Disponible pour opportunités Data & IA • Dakar / Remote', en: 'Open to Data & AI opportunities • Dakar / Remote' })}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Awa Seyni Niass<span className="text-em">.</span><br />
          <span className="mt-3 block text-balance text-3xl font-bold leading-[1.1] sm:text-5xl">Data Analyst &amp; AI/ML Engineer Enthusiast</span>
        </motion.h1>
        <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400">{t({ fr: 'Je transforme les données en solutions intelligentes, adaptées aux réalités du Sénégal : détection de fraude, IA vocale, tableaux de bord. Je prototype et déploie mes modèles de bout en bout.', en: 'I turn data into intelligent solutions built for Senegal’s realities: fraud detection, voice AI, dashboards. I prototype and deploy my models end to end.' })}</p>
        <p className="mt-3 text-sm text-mut">Master 2 Data &amp; IA · ISM Dakar</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={`${b} bg-em text-white dark:text-[#10140D]`}><ArrowDown size={16} />{t({ fr: 'Explorer mes projets', en: 'Explore my work' })}</a>
          <a href={LINKS.cv} download className={`${b} border border-rose text-rose hover:bg-rose hover:text-white dark:hover:text-[#10140D]`}><Download size={16} />{t({ fr: 'Télécharger mon CV', en: 'Download my CV' })}</a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={`${b} border border-slate-300/80 !px-3.5 hover:border-em hover:text-em dark:border-white/15`}><Github size={18} /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className={`${b} border border-slate-300/80 !px-3.5 hover:border-em hover:text-em dark:border-white/15`}><Linkedin size={18} /></a>
        </div>
      </div>
      {/* Photo dans un rectangle arrondi, bordure fine et dégradé doux pour la fondre dans le décor */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto w-full max-w-sm">
        <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-rose/30 via-em/15 to-transparent blur-xl" />
        <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-rose-soft to-em/5 p-2 dark:border-white/10">
          <img src="/photo.jpg" alt={t({ fr: 'Portrait d’Awa Niass', en: 'Portrait of Awa Niass' })} width={600} height={600} fetchPriority="high" className="aspect-[4/5] w-full rounded-[1.25rem] object-cover object-[50%_30%]" />
        </div>
      </motion.div>
    </section>
  )
}
