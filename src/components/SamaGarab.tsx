import { motion } from 'motion/react'
import { ScanLine, PhoneCall, Keyboard, BellRing, MessageCircle, ExternalLink, Target, Network, Sparkles, Trophy, ShieldCheck, Users } from 'lucide-react'
import { useT } from '../i18n'
import Reveal from './Reveal'
import { GLASS } from './ui'

/** Contenu aligné sur le deck de la finale Banlieue Smart Genius 2026 (BSG2026_SamaGarab.pptx) */
const TEAM = [
  { name: 'Mame Diarra Sylla', role: { fr: 'Porteuse du projet · vision et partenariats', en: 'Project lead · vision and partnerships' } },
  { name: 'Maguette Koundoul', role: { fr: 'Produit et expérience utilisateur', en: 'Product and user experience' } },
  { name: 'Ramata Seck', role: { fr: 'Technique et démonstration', en: 'Tech and demo' } },
  { name: 'Awa Seyni Niass', role: { fr: 'Terrain, familles et pharmacies', en: 'Field work, families and pharmacies' }, me: true },
]

/** Schéma d'architecture : du scan de l'ordonnance à l'alerte de l'aidant */
function Flow() {
  const t = useT()
  const nodes = [
    { k: 'in', l: { fr: 'Ordonnance scannée', en: 'Scanned prescription' }, s: { fr: 'espace aidant', en: 'caregiver space' } },
    { k: 'ai', l: { fr: 'IA', en: 'AI' }, s: { fr: 'médicaments, heures', en: 'meds, times' } },
    { k: 'db', l: { fr: 'Supabase', en: 'Supabase' }, s: { fr: 'planning, suivi', en: 'schedule, tracking' } },
    { k: 'call', l: { fr: 'Twilio', en: 'Twilio' }, s: { fr: 'appel en wolof · SMS', en: 'Wolof call · SMS' } },
    { k: 'key', l: { fr: 'Touche 1 / 2', en: 'Key 1 / 2' }, s: { fr: 'téléphone simple', en: 'basic phone' } },
    { k: 'out', l: { fr: 'Alerte aidant', en: 'Caregiver alert' }, s: { fr: 'prise, oubli, stock', en: 'dose, missed, stock' } },
  ]
  return (
    <ol aria-label={t({ fr: 'Schéma d’architecture', en: 'Architecture diagram' })} className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3">
      {nodes.map((n, i) => (
        <li key={n.k} className="relative rounded-lg border border-em/30 bg-em/5 px-2.5 py-1.5">
          <p className="font-mono text-[11px] font-bold text-ink">{i + 1}. {t(n.l)}</p>
          <p className="text-[10px] leading-tight">{t(n.s)}</p>
          {/* flèche vers l'étape suivante, masquée en fin de rangée (2 colonnes, puis 3 dès sm) */}
          {i < nodes.length - 1 && <span aria-hidden className={`absolute -right-4 top-1/2 -translate-y-1/2 text-xs text-em ${i % 2 === 1 ? 'hidden' : 'inline'} ${i % 3 === 2 ? 'sm:hidden' : 'sm:inline'}`}>→</span>}
        </li>))}
    </ol>
  )
}

export default function SamaGarab() {
  const t = useT()
  const steps = [
    { Icon: ScanLine, h: { fr: 'L’aidant scanne l’ordonnance', en: 'Caregiver scans the prescription' }, p: { fr: 'L’IA lit les médicaments et les heures.', en: 'AI reads the medications and times.' } },
    { Icon: PhoneCall, h: { fr: 'Un appel vocal en wolof', en: 'A voice call in Wolof' }, p: { fr: 'À l’heure, sur n’importe quel téléphone, même sans Internet.', en: 'On time, on any phone, even without internet.' } },
    { Icon: Keyboard, h: { fr: 'Il appuie sur 1 ou 2', en: 'They press 1 or 2' }, p: { fr: '1 = waaw, j’ai pris · 2 = déedéet.', en: '1 = waaw, I took it · 2 = déedéet (no).' } },
    { Icon: BellRing, h: { fr: 'L’aidant le voit aussitôt', en: 'Caregiver sees it at once' }, p: { fr: 'Alertes : prise, oubli, rendez-vous, stock.', en: 'Alerts: dose, missed dose, appointment, stock.' } },
  ]
  const chips = (xs: string[]) => <div className="flex flex-wrap gap-1.5">{xs.map((x) => <span key={x} className="rounded-md border border-slate-200/80 bg-card px-2 py-0.5 font-mono text-[11px] text-ink/80 dark:border-white/10">{x}</span>)}</div>
  const blocks = [
    { Icon: Target, h: { fr: 'Problème résolu', en: 'Problem solved' }, body: <>
      <p><i>{t({ fr: '« Tu as pris tes médicaments ? »', en: '“Did you take your medication?”' })}</i> {t({ fr: 'Au bout du fil, le proche ne sait jamais vraiment : oublis, distance, enfant malade gardé par la grand-mère, boîte qui se termine sans que personne ne le voie.', en: 'On the other end of the line, the relative never really knows: forgotten doses, distance, a sick child looked after by a grandmother, a box running out unnoticed.' })}</p>
      <p className="mt-2"><b className="font-mono text-base text-em">{t({ fr: '28,2 %', en: '28.2%' })}</b> {t({ fr: 'des adultes sont hypertendus au Sénégal (enquête STEPS 2024, ministère de la Santé).', en: 'of adults in Senegal have hypertension (STEPS 2024 survey, Ministry of Health).' })}</p></> },
    { Icon: Network, h: { fr: 'Architecture technique', en: 'Technical architecture' }, body: <>
      {chips([t({ fr: 'IA · lecture d’ordonnance', en: 'AI · prescription reading' }), t({ fr: 'Assistant vocal wolof / français', en: 'Wolof / French voice assistant' }), 'Supabase', 'Twilio', t({ fr: 'Appel GSM · SMS · notification', en: 'GSM call · SMS · notification' }), t({ fr: 'Espaces aidant & patient', en: 'Caregiver & patient spaces' })])}
      <Flow /></> },
    { Icon: Sparkles, h: { fr: 'Impact & fonctionnalités clés', en: 'Impact & key features' }, body: <ul className="space-y-1">{[
      { fr: 'Sans smartphone, sans appli, sans savoir lire', en: 'No smartphone, no app, no reading needed' },
      { fr: 'Rendez-vous rappelés la veille, en wolof', en: 'Appointments recalled the day before, in Wolof' },
      { fr: 'Stock suivi, boîte renouvelée à temps', en: 'Stock tracked, box renewed on time' },
      { fr: 'Messages de soutien et ressenti partagé si le patient le veut', en: 'Support messages, and feelings shared if the patient wishes' },
    ].map((x) => <li key={x.fr}>✦ {t(x)}</li>)}</ul> },
  ]
  const plans = [
    { h: { fr: 'Découverte', en: 'Discovery' }, price: { fr: 'Gratuit à vie', en: 'Free forever' }, p: { fr: '1 proche · 1 traitement, notification parlante sur smartphone.', en: '1 relative · 1 treatment, talking notification on a smartphone.' } },
    { h: { fr: 'Famille', en: 'Family' }, price: { fr: 'dès 2 500 FCFA / mois · 7 € diaspora', en: 'from 2,500 FCFA / month · €7 diaspora' }, p: { fr: 'Plusieurs proches, appels vocaux, rendez-vous, alertes, stock · Wave ou Orange Money.', en: 'Several relatives, voice calls, appointments, alerts, stock · Wave or Orange Money.' } },
    { h: { fr: 'Partenaires', en: 'Partners' }, price: { fr: 'Licence mensuelle', en: 'Monthly licence' }, p: { fr: 'Pharmacies, mutuelles et cliniques visées, avec l’accord du patient.', en: 'Targeting pharmacies, health insurers and clinics, with patient consent.' } },
  ]
  const pilot = [
    { when: { fr: 'Janv. 2027', en: 'Jan. 2027' }, what: { fr: 'Demande CDP · tarif opérateur', en: 'Data-protection (CDP) filing · operator rate' } },
    { when: { fr: 'Févr. 2027', en: 'Feb. 2027' }, what: { fr: 'Début du pilote · 10 familles', en: 'Pilot starts · 10 families' } },
    { when: { fr: 'Avr. 2027', en: 'Apr. 2027' }, what: { fr: '30 familles, dont 10 avec un téléphone à touches', en: '30 families, 10 of them with a keypad phone' } },
    { when: { fr: 'Juil. 2027', en: 'Jul. 2027' }, what: { fr: 'Bilan de 6 mois, puis pulaar et sérère', en: '6-month review, then Pulaar and Serer' } },
  ]
  return (
    <section id="samagarab" className="mx-auto max-w-6xl px-5 py-12">
      <Reveal className="relative overflow-hidden rounded-3xl bg-[#101B2D] p-8 text-[#F8FAFC] md:p-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-2 border-[#10B981]/50 shadow-[0_0_0_36px_rgba(16,185,129,.1),0_0_0_80px_rgba(16,185,129,.05)]" />
        <p className="relative mb-4 text-xs uppercase tracking-[0.18em] text-[#10B981]">{t({ fr: 'Projet phare · Étude de cas', en: 'Flagship project · Case study' })}</p>
        <h2 className="relative font-display text-5xl font-extrabold md:text-8xl">SAMA GARAB</h2>
        <p className="relative mt-5 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-2 text-sm text-[#FDE68A]">
          <Trophy size={16} className="shrink-0" /><b>{t({ fr: 'Prix « Audace et Courage »', en: '“Audace et Courage” (Boldness & Courage) Award' })}</b><span className="opacity-80">— Banlieue Smart Genius 2026 · {t({ fr: 'finale du 13 décembre, catégorie Build & Ship', en: 'final on 13 December, Build & Ship category' })}</span>
        </p>
        <p className="relative mt-5 max-w-2xl font-display text-xl italic md:text-2xl">{t({ fr: 'Prendre soin de ceux qu’on aime, même à distance.', en: 'Caring for the people we love, even from afar.' })}</p>
        <p className="relative mt-4 max-w-2xl opacity-80">{t({ fr: 'Pensé pour ceux qui n’ont pas de smartphone : l’aidant organise le traitement, le patient reçoit un appel en wolof et répond d’une touche. Un appel, une touche.', en: 'Designed for people without a smartphone: the caregiver organises the treatment, the patient gets a call in Wolof and answers with one key. One call, one key.' })}</p>
      </Reveal>

      <Reveal className={`${GLASS} mt-8 rounded-3xl p-4 md:p-6`}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="rounded-full border border-em px-3 py-1 text-xs uppercase tracking-wider text-em">{t({ fr: 'Démonstration réelle', en: 'Real demo' })}</span>
            <h3 className="mt-3 font-display text-2xl font-bold md:text-3xl">{t({ fr: 'Sama Garab en action', en: 'Sama Garab in action' })}</h3>
          </div>
          <a href="https://sama-garab.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-em hover:underline">{t({ fr: 'Essayer l’application, sans rien installer', en: 'Try the app, nothing to install' })}<ExternalLink size={14} /></a>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <figure>
            {/* Maquette de smartphone en CSS, tenu à l'horizontale : la vidéo est en 16:9 */}
            <div className="relative rounded-[1.8rem] bg-[#0B0F17] p-2 px-5 shadow-2xl shadow-[#101B2D]/30 ring-1 ring-white/10 sm:rounded-[2.4rem] sm:p-3 sm:px-9">
              <span aria-hidden className="absolute left-1.5 top-1/2 h-10 w-2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10 sm:left-3 sm:h-16 sm:w-3.5" />
              <video controls preload="metadata" playsInline poster="/sama-garab-poster.webp" width={1920} height={1080}
                aria-label={t({ fr: 'Vidéo de démonstration de Sama Garab : accueil vocal en wolof, appel de rappel sur un téléphone simple, assistant et suivi par l’aidant', en: 'Sama Garab demo video: voice welcome in Wolof, reminder call on a basic phone, assistant and caregiver follow-up' })}
                className="aspect-video h-auto w-full rounded-[1.4rem] bg-[#101B2D]">
                <source src="/sama-garab-demo.mp4" type="video/mp4" />
                {t({ fr: 'Votre navigateur ne lit pas cette vidéo. ', en: 'Your browser cannot play this video. ' })}<a href="/sama-garab-demo.mp4" className="text-em underline">{t({ fr: 'Télécharger la démonstration', en: 'Download the demo' })}</a>
              </video>
            </div>
            <figcaption className="mt-3 text-sm text-mut">{t({ fr: 'Démonstration de l’application (53 s) : accueil vocal en wolof, rappel par appel sur un téléphone simple (touche 1 ou 2), assistant intégré et suivi par l’aidant.', en: 'App demo (53 s): voice welcome in Wolof, reminder call on a basic phone (key 1 or 2), built-in assistant and caregiver follow-up.' })}</figcaption>
            <p className="mt-4 flex gap-2 rounded-xl border border-em/30 bg-em/5 p-3 text-xs text-mut"><ShieldCheck size={16} className="mt-px shrink-0 text-em" />{t({ fr: 'Garde-fous : aucun diagnostic · la touche 1 est une déclaration, pas une preuve · ordonnance jamais modifiée · données protégées (loi 2008-12, CDP).', en: 'Safeguards: no diagnosis · key 1 is a statement, not proof · prescription never altered · data protected (Senegal law 2008-12, CDP).' })}</p>
          </figure>
          <div className="grid gap-3">
            {blocks.map(({ Icon, h, body }) => (
              <div key={h.en} className="rounded-2xl border border-slate-200/80 bg-bg/60 p-4 dark:border-white/10">
                <h4 className="flex items-center gap-2 font-display text-base font-bold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-em/10 text-em"><Icon size={15} /></span>{t(h)}</h4>
                <div className="mt-2 text-sm text-mut">{body}</div>
              </div>))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-10"><h3 className="font-display text-3xl font-bold">{t({ fr: 'Un appel. Une touche.', en: 'One call. One key.' })}</h3></Reveal>
      <ol className="relative mt-6 grid gap-4 md:grid-cols-4">
        <motion.div aria-hidden className="absolute left-[12%] right-[12%] top-9 hidden h-px origin-left bg-em md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
        {steps.map(({ Icon, h, p }, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className={`${GLASS} relative rounded-2xl p-5`}>
            <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-em text-white"><Icon size={18} /></span>
            <p className="font-mono text-xs text-mut">0{i + 1}</p><h4 className="font-display text-lg font-bold">{t(h)}</h4><p className="mt-1 text-sm text-mut">{t(p)}</p>
          </motion.li>))}
      </ol>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Reveal className={`${GLASS} rounded-2xl p-6`}>
          <span className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wider text-mut">{t({ fr: 'Maquette illustrative', en: 'Illustrative mockup' })}</span>
          <h4 className="mt-3 font-display text-2xl font-bold">{t({ fr: 'Interface de l’aidant', en: 'Caregiver interface' })}</h4>
          <div className="mt-4 max-w-xs rounded-2xl border border-line p-4 text-sm">
            <b>{t({ fr: 'Prises du jour', en: 'Today’s intakes' })}</b>
            {[['Médicament 1 · matin', 'Medication 1 · morning', 'ok'], ['Médicament 2 · midi', 'Medication 2 · noon', 'no'], ['Médicament 1 · soir', 'Medication 1 · evening', '']].map(([fr, en, s]) => (
              <div key={fr} className="flex justify-between gap-3 border-b border-line py-2 last:border-0"><span>{t({ fr, en })}</span><span className={s === 'ok' ? 'font-bold text-em' : s === 'no' ? 'font-bold text-orange-700 dark:text-orange-400' : 'text-mut'}>{s === 'ok' ? t({ fr: 'Pris (1)', en: 'Taken (1)' }) : s === 'no' ? t({ fr: 'Non pris (2)', en: 'Not taken (2)' }) : t({ fr: 'Appel prévu', en: 'Call scheduled' })}</span></div>))}
          </div>
          <p className="mt-3 text-xs text-mut">{t({ fr: 'Données fictives, pas une capture de l’application.', en: 'Placeholder data, not a screenshot of the app.' })}</p>
        </Reveal>
        <Reveal delay={0.1} className={`${GLASS} rounded-2xl p-6`}>
          <span className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wider text-mut">{t({ fr: 'Maquette illustrative', en: 'Illustrative mockup' })}</span>
          <h4 className="mt-3 flex items-center gap-2 font-display text-2xl font-bold"><MessageCircle size={20} className="text-em" />{t({ fr: 'Assistant', en: 'Assistant' })}</h4>
          <div className="mt-4 max-w-xs space-y-2 text-sm"><p className="ml-auto w-fit rounded-2xl bg-em/15 px-4 py-2">{t({ fr: 'Comment ajouter un rappel ?', en: 'How do I add a reminder?' })}</p><p className="w-fit rounded-2xl bg-line px-4 py-2">{t({ fr: 'Ouvre la page du traitement, puis ajoute une heure et un médicament.', en: 'Open the treatment page, then add a time and a medication.' })}</p></div>
          <p className="mt-3 text-xs text-mut">{t({ fr: 'Assistant en wolof et en français, vocal côté patient. Il guide dans l’application et ne donne jamais d’avis médical.', en: 'Assistant in Wolof and French, voice-based for patients. It guides users through the app and never gives medical advice.' })}</p>
        </Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Reveal className={`${GLASS} rounded-2xl p-6`}>
          <span className="text-xs uppercase tracking-wider text-em">{t({ fr: 'Modèle économique visé', en: 'Target business model' })}</span>
          <h4 className="mt-2 font-display text-2xl font-bold">{t({ fr: 'Freemium : l’aidant paie, le patient ne paie rien', en: 'Freemium: the caregiver pays, the patient pays nothing' })}</h4>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {plans.map((x) => <div key={x.h.en} className="rounded-xl border border-slate-200/80 bg-bg/60 p-3 dark:border-white/10"><p className="font-display font-bold">{t(x.h)}</p><p className="mt-1 font-mono text-xs text-em">{t(x.price)}</p><p className="mt-1 text-xs text-mut">{t(x.p)}</p></div>)}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-2xl border border-dashed border-em/70 bg-card/40 p-6 backdrop-blur-md">
          <span className="text-xs uppercase tracking-wider text-em">{t({ fr: 'Perspectives : pilote prévu, pas encore réalisé', en: 'Outlook: planned pilot, not yet carried out' })}</span>
          <h4 className="mt-2 font-display text-2xl font-bold">{t({ fr: 'Pilote de 30 familles', en: '30-family pilot' })}</h4>
          <ol className="mt-4 space-y-2 text-sm">{pilot.map((x) => <li key={x.when.fr} className="flex gap-3"><span className="w-24 shrink-0 font-mono text-xs leading-5 text-em">{t(x.when)}</span><span className="text-mut">{t(x.what)}</span></li>)}</ol>
        </Reveal>
      </div>

      <Reveal className={`${GLASS} mt-4 rounded-2xl p-6`}>
        <h4 className="flex items-center gap-2 font-display text-2xl font-bold"><Users size={20} className="text-em" />{t({ fr: 'Un projet d’équipe', en: 'A team project' })}</h4>
        <p className="mt-1 text-sm text-mut">{t({ fr: 'Quatre femmes formées à l’Orange Digital Center (Sonatel), basées à Thiaroye.', en: 'Four women trained at the Orange Digital Center (Sonatel), based in Thiaroye.' })}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => <li key={m.name} className={`rounded-xl border p-3 ${m.me ? 'border-em/50 bg-em/10' : 'border-slate-200/80 bg-bg/60 dark:border-white/10'}`}><p className="font-display font-bold">{m.name}{m.me && <span className="ml-2 font-mono text-[10px] uppercase text-em">{t({ fr: 'moi', en: 'me' })}</span>}</p><p className="text-xs text-mut">{t(m.role)}</p></li>)}
        </ul>
      </Reveal>
    </section>
  )
}
