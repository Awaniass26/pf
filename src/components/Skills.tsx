import { BarChart3, Brain, CheckCircle2, Code2, FlaskConical, Wrench } from 'lucide-react'
import { useT } from '../i18n'
import { EXPLORING, SKILLS } from '../data'
import { GLASS } from './ui'
import { TechIcon, TechPill, hasTech } from './Tech'
import Section from './Section'
import Reveal from './Reveal'
const ICONS = [BarChart3, Brain, Code2, Wrench]
export default function Skills() {
  const t = useT()
  return (
    <Section id="skills" eyebrow={t({ fr: 'Compétences', en: 'Skills' })} title={t({ fr: 'Compétences & technologies', en: 'Skills & technologies' })}>
      <p className="-mt-4 mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-em"><CheckCircle2 size={15} />{t({ fr: 'Maîtrisé · utilisé dans des projets livrés', en: 'Proficient · used in delivered projects' })}<span className="normal-case tracking-normal text-mut">— {t({ fr: 'cliquez sur une techno pour ouvrir sa documentation', en: 'click a tool to open its docs' })}</span></p>
      {/* 4 piliers, pilules simples : ni pourcentages ni étoiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s, i) => { const Icon = ICONS[i]; return (
          <Reveal key={s.title.en} delay={i * 0.05} className={`${GLASS} rounded-2xl p-5`}>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-soft text-rose"><Icon size={16} /></span>{t(s.title)}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">{s.items.map((x) => <li key={x}><TechPill name={x} /></li>)}</ul>
          </Reveal>) })}
      </div>
      {/* En exploration : R&D, pas encore éprouvé en projet livré */}
      <Reveal className="mt-4 rounded-2xl border border-dashed border-slate-300/80 p-5 dark:border-white/15">
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-mut"><FlaskConical size={15} />{t({ fr: 'En exploration · R&D', en: 'Exploring · R&D' })}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {EXPLORING.map((x) => { const ic = x.name.split(' · ').reverse().find(hasTech); return <li key={x.name} title={t(x.note)} className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300/80 px-3 py-1.5 text-sm dark:border-white/15">{ic && <TechIcon name={ic} size={15} />}<span><b className="font-semibold">{x.name}</b><span className="text-mut"> · {t(x.note)}</span></span></li> })}
        </ul>
        <p className="mt-4 text-xs text-mut">{t({ fr: 'Sujets que j’apprends et teste en ce moment : je les distingue volontairement de ce que j’ai déjà livré.', en: 'Topics I’m learning and testing right now: I deliberately keep them apart from what I’ve already delivered.' })}</p>
      </Reveal>
    </Section>
  )
}
