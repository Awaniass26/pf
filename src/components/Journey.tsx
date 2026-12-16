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
        <p className="mt-3 text-mut">{t({ fr: 'Apprentissage continu, innovation technologique en Afrique, langues locales et IA, résolution de problèmes concrets. Côté création, je conçois aussi des visuels et des sites (Zeyfawa Design) : un atout pour rendre mes outils data lisibles. Hors écran : lecture, cinéma, natation et arts visuels.', en: 'Continuous learning, technology innovation in Africa, local languages and AI, solving concrete problems. On the creative side, I also design visuals and websites (Zeyfawa Design): an asset for making my data tools easy to read. Away from the screen: reading, cinema, swimming and visual arts.' })}</p></Reveal>
    </Section>
  )
}
