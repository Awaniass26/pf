import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, FlaskConical, Hammer, Images, Lock, Maximize2, Sprout, X } from 'lucide-react'
import { Github } from './Brand'
import { useT, type Bi } from '../i18n'
import { PROJECTS, type Cat, type Figure, type Project, type Status } from '../data'
import { CAT_UI, GLASS } from './ui'
import Section from './Section'

const ST: Record<Status, Bi> = { done: { fr: 'Terminé', en: 'Completed' }, progress: { fr: 'En cours', en: 'In progress' }, experimental: { fr: 'Expérimental', en: 'Experimental' } }
const CATS: Cat[] = ['ml', 'bi', 'fintech', 'dev']
type Open = (f: Figure) => void

const Tag = ({ x }: { x: string }) => <span className="rounded-md border border-slate-200/80 bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-ink/80 dark:border-white/10">{x}</span>

function Domain({ cat }: { cat: Cat }) {
  const t = useT(); const c = CAT_UI[cat]
  return <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${c.text}`}><span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />{t(c.label)}</span>
}

/** Lien vers le code, ou badge clair quand il n'y a pas de dépôt public (évite les liens morts) */
function Access({ p }: { p: Project }) {
  const t = useT()
  const badge = 'inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs'
  if (p.repo) return <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-em hover:underline"><Github size={15} />{t({ fr: 'Voir le code', en: 'View code' })}</a>
  if (p.privateRepo) return <span className={`${badge} border-slate-300/80 text-mut dark:border-white/15`}><Lock size={13} />{p.links?.some((l) => l.href.startsWith('http')) ? t({ fr: 'Code privé — démo en ligne disponible', en: 'Private code — live demo available' }) : t({ fr: 'Dépôt privé — architecture disponible sur demande', en: 'Private repo — architecture available on request' })}</span>
  if (p.status === 'progress') return <span className={`${badge} border-amber-500/40 text-amber-700 dark:text-amber-400`}><Hammer size={13} />{t({ fr: 'Prototype en cours', en: 'Prototype in progress' })}</span>
  if (p.status === 'experimental') return <span className={`${badge} border-violet-500/40 text-violet-700 dark:text-violet-300`}><FlaskConical size={13} />{t({ fr: 'Exploration R&D', en: 'R&D exploration' })}</span>
  return null
}

function StatusPill({ s }: { s: Status }) {
  const t = useT()
  return <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${s === 'done' ? 'bg-em/10 text-em' : 'bg-slate-500/10 text-mut'}`}>{t(ST[s])}</span>
}

/** Vraie figure du projet, cliquable pour l'agrandir */
function Fig({ fig, onOpen }: { fig: Figure; onOpen: Open }) {
  const t = useT()
  return (
    <button type="button" onClick={() => onOpen(fig)} aria-label={t({ fr: 'Agrandir : ', en: 'Enlarge: ' }) + t(fig.alt)} className="group block w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left dark:border-white/10">
      {/* fausse fenêtre de navigateur minimaliste */}
      <span aria-hidden className="flex items-center gap-1.5 border-b border-slate-200/80 bg-slate-100 px-3 py-2 dark:border-white/10 dark:bg-[#1A2333]">
        {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-slate-300 dark:bg-white/20" />)}
      </span>
      <span className="relative block aspect-video overflow-hidden">
        <img src={fig.src} alt={t(fig.alt)} loading="lazy" decoding="async" className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute right-2 top-2 rounded-full bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={14} /></span>
      </span>
    </button>
  )
}

/** Grande carte du Top 4 */
function TopCard({ p, onOpen, span }: { p: Project; onOpen: Open; span: 5 | 7 | 12 }) {
  const t = useT(); const c = CAT_UI[p.cat]
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }}
      className={`${GLASS} flex flex-col gap-5 rounded-3xl p-5 transition-colors md:p-6 ${c.hover} ${span === 12 ? 'lg:col-span-12 lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-8' : span === 7 ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
      {p.fig
        ? <Fig fig={p.fig} onOpen={onOpen} />
        : <div className={`flex aspect-[16/9] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-emerald-500/40 ${c.soft} px-6 text-center`}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"><Sprout size={24} /></span>
            <p className="font-mono text-xs text-mut">{t({ fr: '// prototype en construction · P.A.S Challenge 2026', en: '// prototype under construction · P.A.S Challenge 2026' })}<br />{t({ fr: 'Visuels publiés dès la première version.', en: 'Visuals will be published with the first version.' })}</p>
          </div>}
      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3"><Domain cat={p.cat} /><StatusPill s={p.status} /></div>
        <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">{p.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mut">{t(p.desc)}</p>
        {p.metrics && <dl className="mt-4 grid grid-cols-3 gap-2">
          {p.metrics.map((m) => <div key={m.v + m.l.en} className="rounded-xl border border-slate-200/80 bg-bg/50 p-3 dark:border-white/10"><dt className="sr-only">{t(m.l)}</dt><dd className="font-mono text-lg font-bold text-em md:text-xl">{m.v}</dd><dd aria-hidden className="mt-0.5 text-[11px] leading-tight text-mut">{t(m.l)}</dd></div>)}
        </dl>}
        {p.flow && <p className="mt-4 whitespace-pre-line rounded-xl bg-[#0B1322] p-3 font-mono text-[11px] leading-6 text-[#10B981]">{'// '}{t({ fr: 'architecture simplifiée', en: 'simplified architecture' })}{'\n'}{t(p.flow)}</p>}
        <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((x) => <Tag key={x} x={x} />)}</div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {p.links?.map((l) => <a key={l.href} href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex items-center gap-1 text-sm font-semibold text-em hover:underline">{t(l.label)}<ArrowUpRight size={15} /></a>)}
          <Access p={p} />
          {p.more?.map((f) => <button key={f.src} type="button" onClick={() => onOpen(f)} className="inline-flex items-center gap-1.5 text-left text-sm text-mut hover:text-em"><Images size={15} className="shrink-0" />{t(f.alt)}</button>)}
        </div>
      </div>
    </motion.article>
  )
}

/** Carte compacte : dense et épurée */
function MiniCard({ p, onOpen }: { p: Project; onOpen: Open }) {
  const t = useT(); const c = CAT_UI[p.cat]
  return (
    <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }}
      className={`${GLASS} flex flex-col rounded-2xl p-5 transition-colors ${c.hover}`}>
      <div className="flex items-center justify-between gap-2"><Domain cat={p.cat} /><StatusPill s={p.status} /></div>
      <h3 className="mt-2 font-display text-lg font-bold leading-snug">{p.name}</h3>
      <p title={t(p.desc)} className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-mut">{t(p.desc)}</p>
      <div className="mt-3 flex flex-wrap gap-1">{p.tech.slice(0, 3).map((x) => <Tag key={x} x={x} />)}{p.tech.length > 3 && <span className="px-1 font-mono text-[11px] text-mut">+{p.tech.length - 3}</span>}</div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Access p={p} />
        {p.fig && <button type="button" onClick={() => onOpen(p.fig!)} className="inline-flex items-center gap-1.5 text-sm text-mut hover:text-em"><Images size={15} />{t({ fr: 'Voir la capture', en: 'View screenshot' })}</button>}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const t = useT(); const [f, setF] = useState<Cat | 'all'>('all'); const [open, setOpen] = useState<Figure | null>(null)
  const list = PROJECTS.filter((p) => f === 'all' || p.cat === f)
  const top = list.filter((p) => p.top), rest = list.filter((p) => !p.top)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const chip = 'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors'
  return (
    <Section id="projects" eyebrow={t({ fr: 'Projets', en: 'Projects' })} title={t({ fr: 'Ce que j’ai construit', en: 'What I’ve built' })}>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t({ fr: 'Filtrer les projets', en: 'Filter projects' })}>
        <button onClick={() => setF('all')} aria-pressed={f === 'all'} className={`${chip} ${f === 'all' ? 'border-em bg-em text-white' : 'border-slate-300/80 hover:border-em dark:border-white/15'}`}>{t({ fr: 'Tous', en: 'All' })}</button>
        {CATS.map((k) => { const c = CAT_UI[k]; return (
          <button key={k} onClick={() => setF(k)} aria-pressed={f === k} className={`${chip} ${f === k ? 'border-em bg-em text-white' : `border-slate-300/80 dark:border-white/15 ${c.hover}`}`}>
            <span className={`h-2 w-2 rounded-full ${f === k ? 'bg-white' : c.dot}`} />{t(c.label)}
          </button>) })}
      </div>

      {top.length > 0 && <>
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-mut">{t({ fr: `// projets phares (${top.length})`, en: `// flagship projects (${top.length})` })}</h3>
        <motion.div layout className="grid gap-4 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {/* Bento : rangées 5/7 puis 7/5 ; une carte seule sur sa rangée prend toute la largeur */}
            {top.map((p, i) => <TopCard key={p.id} p={p} onOpen={setOpen} span={i === top.length - 1 && i % 2 === 0 ? 12 : (i % 4 === 1 || i % 4 === 2) ? 7 : 5} />)}
          </AnimatePresence>
        </motion.div>
      </>}

      {rest.length > 0 && <>
        <h3 className={`mb-4 font-mono text-xs uppercase tracking-[0.18em] text-mut ${top.length ? 'mt-12' : ''}`}>{t({ fr: `// autres projets (${rest.length})`, en: `// other projects (${rest.length})` })}</h3>
        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((p) => <MiniCard key={p.id} p={p} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.div>
      </>}

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label={t(open.alt)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B2D]/85 p-4 backdrop-blur-sm">
            <motion.figure initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="relative max-h-full max-w-5xl overflow-auto rounded-2xl bg-white p-4">
              <button autoFocus onClick={() => setOpen(null)} aria-label={t({ fr: 'Fermer', en: 'Close' })} className="absolute right-3 top-3 rounded-full bg-[#101B2D] p-2 text-white"><X size={16} /></button>
              <img src={open.src} alt={t(open.alt)} className="max-h-[78vh] w-auto" />
              <figcaption className="mt-3 text-sm text-[#5B6678]">{t(open.caption)}</figcaption>
            </motion.figure>
          </motion.div>)}
      </AnimatePresence>
    </Section>
  )
}
