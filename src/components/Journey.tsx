import { useT } from '../i18n'
import { JOURNEY } from '../data'
import Section from './Section'
import Reveal from './Reveal'
export default function Journey() {
  const t = useT()
  return (
    <Section id="journey" eyebrow={t({ fr: 'Parcours', en: 'Journey' })} title={t({ fr: 'Parcours d’apprentissage', en: 'Learning journey' })}>
      <ol className="max-w-2xl border-l-2 border-line pl-8">
        {JOURNEY.map((j) => (
          <Reveal key={j.where + j.what.en} className="relative mb-9">
            <span aria-hidden className={`absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full ${j.now ? 'bg-rose-fill ring-4 ring-rose-soft' : 'border-2 border-rose bg-bg'}`} />
            <p className="text-sm font-bold text-em">{j.where} · <span className="font-normal text-mut">{t(j.when)}</span></p>
            <p className="mt-1 font-display text-xl">{t(j.what)}</p>
          </Reveal>))}
      </ol>
      <Reveal className="mt-12 max-w-2xl"><h3 className="font-display text-3xl">{t({ fr: 'Au-delà du code', en: 'Beyond code' })}</h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm">
          {[{ fr: 'IA & langues locales', en: 'AI & local languages' }, { fr: 'Tech en Afrique', en: 'Tech in Africa' }, { fr: 'Design · Zeyfawa Design', en: 'Design · Zeyfawa Design' }, { fr: 'Lecture', en: 'Reading' }, { fr: 'Cinéma', en: 'Cinema' }, { fr: 'Natation', en: 'Swimming' }, { fr: 'Arts visuels', en: 'Visual arts' }].map((x) => <li key={x.en} className="rounded-full border border-line bg-card/80 px-3 py-1.5">{t(x)}</li>)}
        </ul></Reveal>
    </Section>
  )
}
