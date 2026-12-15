import { motion } from 'motion/react'
import { Pill, PhoneCall, Keyboard, BellRing, MessageCircle, ExternalLink, Target, Network, Sparkles } from 'lucide-react'
import { useT } from '../i18n'
import Reveal from './Reveal'
import { GLASS } from './ui'
export default function SamaGarab() {
  const t = useT()
  const steps = [
    { Icon: Pill, h: { fr: 'L’aidant renseigne', en: 'Caregiver sets up' }, p: { fr: 'Il saisit et organise le traitement du patient.', en: 'They enter and organize the patient’s treatment.' } },
    { Icon: PhoneCall, h: { fr: 'Appel automatisé', en: 'Automated call' }, p: { fr: 'À l’heure prévue, rappel vocal en wolof.', en: 'At the scheduled time, a voice reminder in Wolof.' } },
    { Icon: Keyboard, h: { fr: 'Le patient répond', en: 'Patient answers' }, p: { fr: 'Touche 1 : pris. Touche 2 : pas pris.', en: 'Key 1: taken. Key 2: not taken.' } },
    { Icon: BellRing, h: { fr: 'L’aidant est informé', en: 'Caregiver informed' }, p: { fr: 'Il peut assurer le suivi auprès du patient.', en: 'They can follow up with the patient.' } },
  ]
  const chips = (xs: string[]) => <div className="flex flex-wrap gap-1.5">{xs.map((x) => <span key={x} className="rounded-md border border-slate-200/80 bg-card px-2 py-0.5 font-mono text-[11px] text-ink/80 dark:border-white/10">{x}</span>)}</div>
  const blocks = [
    { Icon: Target, h: { fr: 'Problème résolu', en: 'Problem solved' }, body: <p>{t({ fr: 'Un patient sans smartphone ni Internet oublie ses prises, et son aidant n’a aucun moyen simple de le savoir à distance.', en: 'A patient without a smartphone or internet forgets doses, and their caregiver has no simple way to know from afar.' })}</p> },
    { Icon: Network, h: { fr: 'Architecture technique', en: 'Technical architecture' }, body: <>{chips([t({ fr: 'IA vocale', en: 'Voice AI' }), 'Supabase', 'Twilio', t({ fr: 'Espace aidant', en: 'Caregiver space' }), 'Chatbot'])}<p className="mt-2 font-mono text-[11px] leading-5">{t({ fr: 'aidant → planning (Supabase) → appel Twilio → touche 1/2 → suivi aidant', en: 'caregiver → schedule (Supabase) → Twilio call → key 1/2 → caregiver follow-up' })}</p></> },
    { Icon: Sparkles, h: { fr: 'Impact & fonctionnalités clés', en: 'Impact & key features' }, body: <ul className="space-y-1">{[{ fr: 'Rappels vocaux en wolof, sans smartphone', en: 'Voice reminders in Wolof, no smartphone' }, { fr: 'Réponse en une touche : 1 pris, 2 non pris', en: 'One-key answer: 1 taken, 2 not taken' }, { fr: 'Aidant informé et impliqué dans le suivi', en: 'Caregiver informed and involved' }, { fr: 'Inclusion numérique, adaptée au Sénégal', en: 'Digital inclusion, built for Senegal' }].map((x) => <li key={x.fr}>✦ {t(x)}</li>)}</ul> },
  ]
  return (
    <section id="samagarab" className="mx-auto max-w-6xl px-5 py-12">
      <Reveal className="relative overflow-hidden rounded-3xl bg-[#101B2D] p-8 text-[#F8FAFC] md:p-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-2 border-[#10B981]/50 shadow-[0_0_0_36px_rgba(16,185,129,.1),0_0_0_80px_rgba(16,185,129,.05)]" />
        <p className="relative mb-4 text-xs uppercase tracking-[0.18em] text-[#10B981]">{t({ fr: 'Projet phare · Étude de cas', en: 'Flagship project · Case study' })}</p>
        <h2 className="relative font-display text-5xl md:text-8xl">SAMA GARAB</h2>
        <p className="relative mt-5 max-w-2xl font-display text-xl italic md:text-2xl">{t({ fr: 'La technologie doit être accessible à tous, même sans smartphone ni Internet.', en: 'Technology should be accessible to everyone, even without a smartphone or internet.' })}</p>
        <p className="relative mt-4 max-w-2xl opacity-80">{t({ fr: 'Application de suivi de traitement qui relie le patient à son aidant. Côté patient : ni smartphone, ni connexion Internet, juste un téléphone qui sonne.', en: 'A treatment-tracking application linking the patient to their caregiver. On the patient side: no smartphone, no internet, just a ringing phone.' })}</p>
      </Reveal>
      <Reveal className={`${GLASS} mt-8 rounded-3xl p-4 md:p-6`}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="rounded-full border border-em px-3 py-1 text-xs uppercase tracking-wider text-em">{t({ fr: 'Démonstration réelle', en: 'Real demo' })}</span>
            <h3 className="mt-3 font-display text-2xl font-bold md:text-3xl">{t({ fr: 'Sama Garab en action', en: 'Sama Garab in action' })}</h3>
          </div>
          <a href="https://sama-garab.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-em hover:underline">{t({ fr: 'Ouvrir l’application', en: 'Open the app' })}<ExternalLink size={14} /></a>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <figure>
            {/* Maquette de smartphone en CSS, tenu à l'horizontale : la vidéo est en 16:9 */}
            <div className="relative rounded-[1.8rem] bg-[#0B0F17] p-2 px-5 sm:rounded-[2.4rem] sm:p-3 sm:px-9 shadow-2xl shadow-[#101B2D]/30 ring-1 ring-white/10">
              <span aria-hidden className="absolute left-1.5 top-1/2 h-10 w-2 sm:left-3 sm:h-16 sm:w-3.5 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10" />
              <video controls preload="metadata" playsInline poster="/sama-garab-poster.webp" width={1920} height={1080}
                aria-label={t({ fr: 'Vidéo de démonstration de Sama Garab : accueil vocal en wolof, appel de rappel sur un téléphone simple, assistant et suivi par l’aidant', en: 'Sama Garab demo video: voice welcome in Wolof, reminder call on a basic phone, assistant and caregiver follow-up' })}
                className="aspect-video h-auto w-full rounded-[1.4rem] bg-[#101B2D]">
                <source src="/sama-garab-demo.mp4" type="video/mp4" />
                {t({ fr: 'Votre navigateur ne lit pas cette vidéo. ', en: 'Your browser cannot play this video. ' })}<a href="/sama-garab-demo.mp4" className="text-em underline">{t({ fr: 'Télécharger la démonstration', en: 'Download the demo' })}</a>
              </video>
            </div>
            <figcaption className="mt-3 text-sm text-mut">{t({ fr: 'Démonstration de l’application (53 s) : accueil vocal en wolof, rappel par appel sur un téléphone simple (touche 1 ou 2), assistant intégré et suivi par l’aidant.', en: 'App demo (53 s): voice welcome in Wolof, reminder call on a basic phone (key 1 or 2), built-in assistant and caregiver follow-up.' })}</figcaption>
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
      <Reveal className="mt-10"><h3 className="font-display text-3xl">{t({ fr: 'Le parcours', en: 'The journey' })}</h3></Reveal>
      <ol className="relative mt-6 grid gap-4 md:grid-cols-4">
        <motion.div aria-hidden className="absolute left-[12%] right-[12%] top-9 hidden h-px origin-left bg-em md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
        {steps.map(({ Icon, h, p }, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className={`${GLASS} relative rounded-2xl p-5`}>
            <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-em text-white"><Icon size={18} /></span>
            <p className="text-xs text-mut">0{i + 1}</p><h4 className="font-display text-xl">{t(h)}</h4><p className="mt-1 text-sm text-mut">{t(p)}</p>
          </motion.li>))}
      </ol>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Reveal className={`${GLASS} rounded-2xl p-6`}>
          <span className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wider text-mut">{t({ fr: 'Maquette illustrative', en: 'Illustrative mockup' })}</span>
          <h4 className="mt-3 font-display text-2xl">{t({ fr: 'Interface de l’aidant', en: 'Caregiver interface' })}</h4>
          <div className="mt-4 max-w-xs rounded-2xl border border-line p-4 text-sm">
            <b>{t({ fr: 'Prises du jour', en: 'Today’s intakes' })}</b>
            {[['Médicament 1 · matin', 'Medication 1 · morning', 'ok'], ['Médicament 2 · midi', 'Medication 2 · noon', 'no'], ['Médicament 1 · soir', 'Medication 1 · evening', '']].map(([fr, en, s]) => (
              <div key={fr} className="flex justify-between gap-3 border-b border-line py-2 last:border-0"><span>{t({ fr, en })}</span><span className={s === 'ok' ? 'font-bold text-em' : s === 'no' ? 'font-bold text-orange-700' : 'text-mut'}>{s === 'ok' ? t({ fr: 'Pris (1)', en: 'Taken (1)' }) : s === 'no' ? t({ fr: 'Non pris (2)', en: 'Not taken (2)' }) : t({ fr: 'Appel prévu', en: 'Call scheduled' })}</span></div>))}
          </div>
          <p className="mt-3 text-xs text-mut">{t({ fr: 'Données fictives, pas une capture de l’application.', en: 'Placeholder data, not a screenshot of the app.' })}</p>
        </Reveal>
        <Reveal delay={0.1} className={`${GLASS} rounded-2xl p-6`}>
          <span className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wider text-mut">{t({ fr: 'Maquette illustrative', en: 'Illustrative mockup' })}</span>
          <h4 className="mt-3 flex items-center gap-2 font-display text-2xl"><MessageCircle size={20} className="text-em" />Chatbot</h4>
          <div className="mt-4 max-w-xs space-y-2 text-sm"><p className="ml-auto w-fit rounded-2xl bg-em/15 px-4 py-2">{t({ fr: 'Comment ajouter un rappel ?', en: 'How do I add a reminder?' })}</p><p className="w-fit rounded-2xl bg-line px-4 py-2">{t({ fr: 'Ouvre la page du traitement, puis ajoute une heure et un médicament.', en: 'Open the treatment page, then add a time and a medication.' })}</p></div>
          <p className="mt-3 text-xs text-mut">{t({ fr: 'Le chatbot accompagne les utilisateurs et facilite l’accès aux informations de la plateforme. Ce n’est pas un outil de diagnostic médical ni de prescription.', en: 'The chatbot guides users and helps them find information on the platform. It is not a tool for medical diagnosis or prescription.' })}</p>
        </Reveal>
      </div>
      <Reveal className="mt-4 rounded-2xl border border-dashed border-em/70 bg-card/40 p-6 backdrop-blur-md"><span className="text-xs uppercase tracking-wider text-em">{t({ fr: 'Perspectives, pas des fonctionnalités déployées', en: 'Perspectives, not deployed features' })}</span><h4 className="mt-2 font-display text-2xl">{t({ fr: 'Feuille de route', en: 'Future roadmap' })}</h4>
          <ul className="mt-3 space-y-1 text-sm text-mut">{[{ fr: 'Partenariats envisagés avec les opérateurs téléphoniques', en: 'Envisaged partnerships with phone operators' }, { fr: 'Collaborations envisagées avec les pharmacies', en: 'Envisaged collaborations with pharmacies' }, { fr: 'Intégration d’autres langues locales', en: 'Integration of other local languages' }, { fr: 'Amélioration du chatbot', en: 'Chatbot improvements' }].map((x) => <li key={x.fr}>→ {t(x)}</li>)}</ul></Reveal>
    </section>
  )
}
