import { motion } from 'motion/react'
import { Sprout, Droplets, Sun, Wifi, GraduationCap, Handshake, Wrench, Users } from 'lucide-react'
import { useT, type Bi } from '../i18n'
import Reveal from './Reveal'

/** Schéma conceptuel animé d’une ferme verticale (illustratif, pas une installation réelle) */
function Farm() {
  const tiers = [70, 130, 190, 250]
  return (
    <svg viewBox="0 0 400 330" role="img" aria-label="Schéma conceptuel d’une ferme verticale intelligente" className="w-full">
      <rect x="40" y="30" width="250" height="260" rx="10" fill="none" stroke="#86EFAC" strokeOpacity=".5" strokeWidth="2" />
      {tiers.map((y, ti) => (
        <g key={y}>
          <motion.rect x="50" y={y - 4} width="230" height="5" rx="2" fill="#A7F3D0" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.4, repeat: Infinity, delay: ti * 0.3 }} />
          <rect x="50" y={y + 10} width="230" height="3" fill="#86EFAC" fillOpacity=".35" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.g key={i} style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} initial={{ scaleY: 0.25 }} animate={{ scaleY: [0.25, 1, 1, 0.25] }} transition={{ duration: 6, repeat: Infinity, delay: ti * 0.5 + i * 0.25, times: [0, 0.55, 0.85, 1], ease: 'easeInOut' }}>
              <rect x={66 + i * 36} y={y - 38} width="3" height="40" fill="#4ADE80" />
              <ellipse cx={61 + i * 36} cy={y - 30} rx="9" ry="5" fill="#22C55E" transform={`rotate(-30 ${61 + i * 36} ${y - 30})`} />
              <ellipse cx={74 + i * 36} cy={y - 22} rx="9" ry="5" fill="#16A34A" transform={`rotate(30 ${74 + i * 36} ${y - 22})`} />
            </motion.g>))}
        </g>))}
      {[0, 1, 2].map((i) => <motion.circle key={i} cx={305} cy={60} r="4" fill="#7DD3FC" animate={{ cy: [60, 270], opacity: [0, 1, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8 }} />)}
      <rect x="302" y="40" width="6" height="240" rx="3" fill="#38BDF8" fillOpacity=".4" />
      {tiers.map((y, i) => <motion.circle key={y} cx="320" cy={y - 10} r="5" fill="#FDE047" animate={{ scale: [1, 1.8, 1], opacity: [1, 0.4, 1] }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }} />)}
      <g fontSize="11" fill="#D1FAE5" fontFamily="Plus Jakarta Sans,sans-serif"><text x="335" y="64">Capteurs</text><text x="335" y="124">Irrigation</text><text x="335" y="184">LED</text><text x="335" y="244">Suivi</text></g>
    </svg>
  )
}
const list = (items: Bi[], t: (b: Bi) => string, mark = '•') => <ul className="mt-3 space-y-2 text-sm">{items.map((x) => <li key={x.fr} className="flex gap-2"><span className="text-[#4ADE80]">{mark}</span>{t(x)}</li>)}</ul>

export default function AgriNova() {
  const t = useT()
  const card = 'rounded-2xl border border-white/10 bg-[#0B2E22]/90 p-6 text-[#ECFDF5] shadow-lg shadow-[#082016]/20 ring-1 ring-inset ring-[#4ADE80]/10 backdrop-blur-md'
  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }
  const pillars = [
    { Icon: Sprout, h: { fr: 'Conception', en: 'Design' }, p: { fr: 'Fermes verticales modulables.', en: 'Modular vertical farms.' } },
    { Icon: Wifi, h: { fr: 'Installation', en: 'Installation' }, p: { fr: 'Infrastructures agricoles intelligentes et connectées.', en: 'Smart, connected agricultural infrastructure.' } },
    { Icon: Wrench, h: { fr: 'Entretien', en: 'Maintenance' }, p: { fr: 'Accompagnement technique continu.', en: 'Ongoing technical support.' } },
    { Icon: GraduationCap, h: { fr: 'Formation', en: 'Training' }, p: { fr: 'Modules pratiques pour particuliers, entreprises et agriculteurs.', en: 'Practical modules for individuals, companies and farmers.' } },
  ]
  return (
    <section id="agrinova" className="mx-auto max-w-6xl px-5 py-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F3D2E] to-[#082016] p-8 text-[#ECFDF5] md:p-14">
        {[0, 1, 2, 3].map((i) => <motion.span aria-hidden key={i} className="absolute h-24 w-10 rounded-[100%_0] bg-[#4ADE80]/15" style={{ left: `${10 + i * 24}%`, top: `${8 + (i % 2) * 55}%` }} animate={{ y: [0, -18, 0], rotate: [0, 14, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }} />)}
        <div className="relative grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#4ADE80]">{t({ fr: 'Initiative · Étude de cas', en: 'Initiative · Case study' })}</p>
            <h2 className="font-display text-5xl md:text-7xl">Agri<span className="italic text-[#4ADE80]">Nova</span></h2>
            <p className="mt-4 font-display text-xl italic md:text-2xl">{t({ fr: 'Fermes verticales intelligentes et agriculture urbaine durable au Sénégal.', en: 'Smart vertical farming and sustainable urban agriculture in Senegal.' })}</p>
            <p className="mt-4 max-w-lg opacity-80">{t({ fr: 'Une initiative pour concevoir, installer et entretenir des fermes verticales intelligentes, et former celles et ceux qui veulent cultiver de façon moderne, écologique et économe en espace.', en: 'An initiative to design, install and maintain smart vertical farms, and to train people who want to grow food in a modern, ecological and space-saving way.' })}</p>
            <p className="mt-4 text-xs opacity-60">{t({ fr: 'Présentation du concept et de l’ambition. Schéma conceptuel illustratif, pas une installation réelle.', en: 'Presentation of the concept and ambition. Illustrative conceptual schema, not an existing installation.' })}</p>
          </Reveal>
          <Reveal delay={0.15}><Farm /></Reveal>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Reveal className={card}><Droplets className="text-[#4ADE80]" /><h3 className="mt-2 font-display text-2xl">{t({ fr: 'Les enjeux', en: 'The challenges' })}</h3>
          {list([{ fr: 'Raréfaction des terres cultivables en milieu urbain', en: 'Scarcity of arable land in cities' }, { fr: 'Sécurité alimentaire', en: 'Food security' }, { fr: 'Effets du changement climatique', en: 'Effects of climate change' }, { fr: 'Besoin de méthodes plus économes en ressources', en: 'Need for more resource-efficient methods' }, { fr: 'Accès difficile aux technologies agricoles modernes', en: 'Limited access to modern agricultural technology' }], t, '✕')}</Reveal>
        <Reveal delay={0.1} className={card}><Sun className="text-[#FDE047]" /><h3 className="mt-2 font-display text-2xl">{t({ fr: 'La solution', en: 'The solution' })}</h3>
          <p className="mt-3 text-sm opacity-80">{t({ fr: 'Produire des fruits et légumes frais de manière optimisée, en exploitant intelligemment l’espace disponible, pour une agriculture urbaine plus durable.', en: 'Produce fresh fruit and vegetables efficiently, making smart use of available space, for more sustainable urban agriculture.' })}</p>
          <p className="mt-3 text-sm opacity-80">{t({ fr: 'Méthodes de culture modernes et écologiques, promues auprès de profils variés.', en: 'Modern, ecological growing methods, promoted to a wide range of people.' })}</p></Reveal>
      </div>

      <motion.ol variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map(({ Icon, h, p }) => <motion.li key={h.en} variants={item} whileHover={{ y: -4 }} className={card}><Icon className="text-[#4ADE80]" size={22} /><h4 className="mt-2 font-display text-xl">{t(h)}</h4><p className="mt-1 text-sm opacity-75">{t(p)}</p></motion.li>)}
      </motion.ol>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Reveal className={card}><h3 className="font-display text-2xl">Impact &amp; Sustainability</h3>
          {list([{ fr: 'Agriculture adaptée aux villes, sur peu d’espace', en: 'Agriculture adapted to cities, using little space' }, { fr: 'Culture pensée pour économiser les ressources', en: 'Growing designed to save resources' }, { fr: 'Fruits et légumes frais produits localement', en: 'Fresh fruit and vegetables produced locally' }, { fr: 'Transmission de savoir-faire par la formation', en: 'Know-how shared through training' }, { fr: 'Contribution à l’autosuffisance alimentaire', en: 'Contribution to food self-sufficiency' }], t, '✦')}
          <p className="mt-3 text-xs opacity-60">{t({ fr: 'Objectifs visés, sans chiffres de production ni résultats annoncés.', en: 'Intended goals, with no production figures or announced results.' })}</p></Reveal>
        <Reveal delay={0.1} className={card}><h3 className="font-display text-2xl">Business Model &amp; {t({ fr: 'Perspectives', en: 'Perspectives' })}</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            {[{ Icon: Handshake, x: { fr: 'Partenariats stratégiques visés', en: 'Targeted strategic partnerships' } }, { Icon: GraduationCap, x: { fr: 'Modules de formation tous niveaux', en: 'Training modules for all levels' } }, { Icon: Wrench, x: { fr: 'Accompagnement technique continu', en: 'Continuous technical support' } }, { Icon: Users, x: { fr: 'Équipe pluridisciplinaire : agriculture, technologie, logistique, formation', en: 'Multidisciplinary team: agriculture, technology, logistics, training' } }].map(({ Icon, x }) => <div key={x.en} className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md"><Icon size={18} className="mb-1 text-[#4ADE80]" />{t(x)}</div>)}
          </div>
          <p className="mt-4 text-sm opacity-80">{t({ fr: 'Ambition : contribuer à la transformation durable du paysage agricole sénégalais et soutenir l’autosuffisance alimentaire.', en: 'Ambition: contribute to the sustainable transformation of Senegal’s agricultural landscape and support food self-sufficiency.' })}</p></Reveal>
      </div>
    </section>
  )
}
