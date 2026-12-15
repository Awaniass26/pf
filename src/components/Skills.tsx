import { CheckCircle2, FlaskConical } from 'lucide-react'
import { useT } from '../i18n'
import { CORE, EXPLORING, SKILLS } from '../data'
import { GLASS } from './ui'
import Section from './Section'
import Reveal from './Reveal'
export default function Skills() {
  const t = useT()
  const tag = 'rounded-md border border-slate-200/80 bg-bg/60 px-2.5 py-1 font-mono text-xs dark:border-white/10'
  return (
    <Section id="skills" eyebrow={t({ fr: 'Compétences', en: 'Skills' })} title={t({ fr: 'Compétences & technologies', en: 'Skills & technologies' })}>
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        {/* Maîtrisé : utilisé dans des projets livrés */}
        <Reveal className={`${GLASS} rounded-3xl p-6 md:p-8`}>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-em"><CheckCircle2 size={15} />{t({ fr: 'Maîtrisé · utilisé dans des projets livrés', en: 'Proficient · used in delivered projects' })}</p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {CORE.map((x) => <div key={x} className="grid min-h-16 place-items-center rounded-2xl border border-em/30 bg-em/10 px-3 py-3 text-center font-display text-base font-bold">{x}</div>)}
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {SKILLS.map((s) => (
              <div key={s.title.en}>
                <h3 className="font-display text-sm font-bold">{t(s.title)}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">{s.items.map((x) => <span key={x} className={tag}>{x}</span>)}</div>
              </div>))}
          </div>
        </Reveal>
        {/* En exploration : R&D, pas encore éprouvé en projet livré */}
        <Reveal delay={0.1} className="rounded-3xl border border-dashed border-violet-500/40 bg-violet-500/5 p-6 backdrop-blur-md md:p-8">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300"><FlaskConical size={15} />{t({ fr: 'En exploration · R&D', en: 'Exploring · R&D' })}</p>
          <ul className="mt-5 space-y-3">
            {EXPLORING.map((x) => (
              <li key={x.name} className="flex items-start gap-3">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                <div><p className="font-display font-bold">{x.name}</p><p className="text-sm text-mut">{t(x.note)}</p></div>
              </li>))}
          </ul>
          <p className="mt-6 text-xs text-mut">{t({ fr: 'Sujets que j’apprends et teste en ce moment : je les distingue volontairement de ce que j’ai déjà livré.', en: 'Topics I’m learning and testing right now: I deliberately keep them apart from what I’ve already delivered.' })}</p>
        </Reveal>
      </div>
    </Section>
  )
}
