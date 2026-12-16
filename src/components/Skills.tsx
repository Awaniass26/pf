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
      <p className="-mt-4 mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-em"><CheckCircle2 size={15} />{t({ fr: 'Maîtrisé · utilisé dans des projets livrés', en: 'Proficient · used in delivered projects' })}</p>
      {/* 4 piliers, pilules simples : ni pourcentages ni étoiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s, i) => { const Icon = ICONS[i]; return (
          <Reveal key={s.title.en} delay={i * 0.05} className={`${GLASS} rounded-2xl p-5`}>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-soft text-rose"><Icon size={16} /></span>{t(s.title)}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">{s.items.map((x) => <li key={x}><TechPill name={x} /></li>)}</ul>
          </Reveal>) })}
      </div>
      {/* En exploration : R&D, pas encore éprouvé en projet livré */}
      <Reveal className="mt-4 rounded-2xl border border-dashed border-line p-5">
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-mut"><FlaskConical size={15} />{t({ fr: 'En exploration · R&D', en: 'Exploring · R&D' })}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {EXPLORING.map((x) => { const ic = x.name.split(' · ').reverse().find(hasTech); return <li key={x.name} className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line px-3 py-1.5 text-sm">{ic && <TechIcon name={ic} size={15} />}{x.name}</li> })}
        </ul>
      </Reveal>
    </Section>
  )
}
