import { ExternalLink, PhoneCall, Target, Trophy, BellRing } from 'lucide-react'
import { useT } from '../i18n'
import Reveal from './Reveal'
import { GLASS } from './ui'

/** Étude de cas courte : badge trophée + vidéo + 3 micro-cartes (contenu aligné sur le deck BSG 2026) */
const CARDS = [
  { Icon: Target, h: { fr: 'Problème', en: 'Problem' }, p: { fr: '28,2 % des adultes hypertendus au Sénégal, traitements souvent oubliés.', en: '28.2% of adults in Senegal hypertensive; doses often missed.' } },
  { Icon: PhoneCall, h: { fr: 'Solution', en: 'Solution' }, p: { fr: 'Appel vocal en wolof, réponse d’une touche, sans smartphone.', en: 'Wolof voice call, one-key answer, no smartphone needed.' } },
  { Icon: BellRing, h: { fr: 'Impact', en: 'Impact' }, p: { fr: 'L’aidant est alerté aussitôt : prise, oubli ou stock épuisé.', en: 'Caregiver alerted at once: dose taken, missed or out of stock.' } },
]
const TEAM = 'Mame Diarra Sylla · Maguette Koundoul · Ramata Seck · Awa Seyni Niass'

export default function SamaGarab() {
  const t = useT()
  return (
    <section id="samagarab" className="mx-auto max-w-6xl px-5 py-12">
      <Reveal className="relative overflow-hidden rounded-3xl bg-[#1E1024] p-6 text-[#FDF2F8] ring-1 ring-[#F472B6]/20 md:p-12 dark:bg-[#191221]">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-2 border-[#F472B6]/50 shadow-[0_0_0_36px_rgba(244,114,182,.1),0_0_0_80px_rgba(244,114,182,.05)]" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">{t({ fr: 'Projet phare', en: 'Flagship project' })}</p>
            <h2 className="font-display text-5xl font-extrabold md:text-7xl">SAMA GARAB</h2>
            <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-1.5 text-sm text-[#FDE68A]">
              <Trophy size={16} className="shrink-0" /><b>{t({ fr: 'Prix « Audace et Courage »', en: '“Audace et Courage” Award' })}</b><span className="opacity-80">· Banlieue Smart Genius 2026</span>
            </p>
          </div>
          <a href="https://sama-garab.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#F472B6] px-5 py-2.5 text-sm font-bold text-[#1E1024] transition-transform hover:-translate-y-0.5">
            {t({ fr: 'Essayer l’application', en: 'Try the app' })}<ExternalLink size={15} />
          </a>
        </div>

        <div className="relative mt-8 grid items-center gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* Maquette de smartphone en CSS, tenu à l'horizontale : la vidéo est en 16:9 */}
          <div className="relative rounded-[1.8rem] bg-[#0B0710] p-2 px-5 shadow-2xl ring-1 ring-white/10 sm:rounded-[2.4rem] sm:p-3 sm:px-9">
            <span aria-hidden className="absolute left-1.5 top-1/2 h-10 w-2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10 sm:left-3 sm:h-16 sm:w-3.5" />
            <video controls preload="metadata" playsInline poster="/sama-garab-poster.webp" width={1920} height={1080}
              aria-label={t({ fr: 'Vidéo de démonstration de Sama Garab (53 s)', en: 'Sama Garab demo video (53 s)' })}
              className="aspect-video h-auto w-full rounded-[1.4rem] bg-[#1E1024]">
              <source src="/sama-garab-demo.mp4" type="video/mp4" />
              <a href="/sama-garab-demo.mp4" className="underline">{t({ fr: 'Télécharger la démonstration', en: 'Download the demo' })}</a>
            </video>
          </div>
          <ul className="grid gap-3">
            {CARDS.map(({ Icon, h, p }) => (
              <li key={h.en} className={`${GLASS} rounded-2xl !border-[#F472B6]/20 !bg-white/5 p-4`}>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F472B6]"><Icon size={15} />{t(h)}</p>
                <p className="mt-1.5 text-sm text-[#FDF2F8]/90">{t(p)}</p>
              </li>))}
          </ul>
        </div>
        <p className="relative mt-6 text-xs text-[#CBD5E1]">{t({ fr: 'Projet d’équipe : ', en: 'Team project: ' })}{TEAM}</p>
      </Reveal>
    </section>
  )
}
