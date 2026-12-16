import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, FlaskConical, Images, Lock, Maximize2, Star, X } from 'lucide-react'
import { Github } from './Brand'
import { useT, type Bi } from '../i18n'
import { PROJECTS, type Cat, type Figure, type Project, type Status } from '../data'
import { CAT_UI, GLASS } from './ui'
import { TechIcon, hasTech } from './Tech'
import Section from './Section'

const ST: Record<Status, Bi> = { done: { fr: 'Terminé', en: 'Completed' }, progress: { fr: 'En cours', en: 'In progress' }, experimental: { fr: 'Expérimental', en: 'Experimental' } }
const CATS: Cat[] = ['ml', 'bi', 'fintech', 'dev']
type Open = (figs: Figure[], i?: number) => void

/** Capture dans une fausse fenêtre de navigateur, ratio 16:9 */
function Shot({ fig, onOpen }: { fig: Figure; onOpen: () => void }) {
  const t = useT()
  return (
    <button type="button" onClick={onOpen} aria-label={t({ fr: 'Agrandir : ', en: 'Enlarge: ' }) + t(fig.alt)} className="group mb-4 block w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left dark:border-white/10">
      <span aria-hidden className="flex items-center gap-1.5 border-b border-slate-200/80 bg-rose-soft px-3 py-2 dark:border-white/10">
        {['bg-rose/70', 'bg-amber-400/80', 'bg-em/70'].map((c) => <span key={c} className={`h-2 w-2 rounded-full ${c}`} />)}
      </span>
      <span className="relative block aspect-video overflow-hidden">
        <img src={fig.src} alt={t(fig.alt)} loading="lazy" decoding="async" className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute right-2 top-2 rounded-full bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={14} /></span>
      </span>
    </button>
  )
}

/** Bouton rond à icône (GitHub, démo, visuels) */
function IconBtn({ href, onClick, label, children }: { href?: string; onClick?: () => void; label: string; children: ReactNode }) {
  const cls = 'grid h-9 w-9 place-items-center rounded-full border border-slate-200/80 text-ink transition-colors hover:border-rose hover:bg-rose-soft hover:text-rose dark:border-white/10'
  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={cls}>{children}</a>
    : <button type="button" onClick={onClick} aria-label={label} title={label} className={cls}>{children}</button>
}

function Card({ p, onOpen }: { p: Project; onOpen: Open }) {
  const t = useT(); const c = CAT_UI[p.cat]
  const figs = [p.fig, ...(p.more ?? [])].filter((x): x is Figure => !!x)
  const icons = p.tech.filter(hasTech), plain = p.tech.filter((x) => !hasTech(x))
  return (
    <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }}
      className={`${GLASS} flex flex-col rounded-2xl p-5 transition-colors hover:border-rose/50`}>
      {p.top && p.fig && <Shot fig={p.fig} onOpen={() => onOpen(figs, 0)} />}
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${c.text}`}><span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />{t(c.label)}</span>
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${p.status === 'done' ? 'bg-em/10 text-em' : 'bg-slate-500/10 text-mut'}`}>{t(ST[p.status])}</span>
      </div>
      <h3 className="mt-2 font-display text-lg font-bold leading-snug">{p.name}</h3>
      {p.highlight && <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-rose-soft px-2.5 py-1 text-xs font-semibold text-rose"><Star size={12} className="shrink-0 fill-current" />{t(p.highlight)}</p>}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mut">{t(p.desc)}</p>
      <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label={t({ fr: 'Technologies', en: 'Technologies' })}>
        {icons.map((x) => <li key={x} title={x} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200/80 bg-card dark:border-white/10"><TechIcon name={x} size={16} /><span className="sr-only">{x}</span></li>)}
        {plain.map((x) => <li key={x} className="rounded-lg border border-slate-200/80 px-2 py-1 text-[11px] text-mut dark:border-white/10">{x}</li>)}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4 dark:border-white/10">
        {p.repo && <IconBtn href={p.repo} label={t({ fr: 'Code sur GitHub', en: 'Code on GitHub' })}><Github size={16} /></IconBtn>}
        {p.demo && <IconBtn href={p.demo} label={t({ fr: 'Application en ligne', en: 'Live app' })}><ExternalLink size={16} /></IconBtn>}
        {figs.length > 0 && <IconBtn onClick={() => onOpen(figs, 0)} label={t({ fr: `Voir les visuels (${figs.length})`, en: `View visuals (${figs.length})` })}><Images size={16} /></IconBtn>}
        {p.caseStudy && <a href={p.caseStudy} className="ml-1 inline-flex items-center gap-1 text-sm font-semibold text-em hover:underline">{t({ fr: 'Étude de cas', en: 'Case study' })}<ArrowUpRight size={14} /></a>}
        <span className="ml-auto" />
        {p.privateRepo && <span className="inline-flex items-center gap-1 text-xs text-mut"><Lock size={12} />{t({ fr: 'Code privé', en: 'Private code' })}</span>}
        {!p.repo && !p.privateRepo && p.status === 'experimental' && <span className="inline-flex items-center gap-1 text-xs text-mut"><FlaskConical size={12} />{t({ fr: 'Exploration R&D', en: 'R&D exploration' })}</span>}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const t = useT(); const [f, setF] = useState<Cat | 'all'>('all')
  const [box, setBox] = useState<{ figs: Figure[]; i: number } | null>(null)
  const list = PROJECTS.filter((p) => f === 'all' || p.cat === f)
  const top = list.filter((p) => p.top), rest = list.filter((p) => !p.top)
  const open: Open = (figs, i = 0) => setBox({ figs, i })
  const step = (d: number) => setBox((b) => (b ? { ...b, i: (b.i + d + b.figs.length) % b.figs.length } : b))
  useEffect(() => {
    if (!box) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setBox(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [box])
  const chip = 'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors'
  const on = 'border-rose bg-rose-soft text-rose font-semibold', off = 'border-slate-300/80 hover:border-rose dark:border-white/15'
  const label = 'mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-mut'
  const fig = box?.figs[box.i]
  return (
    <Section id="projects" eyebrow={t({ fr: 'Projets', en: 'Projects' })} title={t({ fr: 'Ce que j’ai construit', en: 'What I’ve built' })}>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t({ fr: 'Filtrer les projets', en: 'Filter projects' })}>
        <button onClick={() => setF('all')} aria-pressed={f === 'all'} className={`${chip} ${f === 'all' ? on : off}`}>{t({ fr: 'Tous', en: 'All' })}</button>
        {CATS.map((k) => { const c = CAT_UI[k]; return (
          <button key={k} onClick={() => setF(k)} aria-pressed={f === k} className={`${chip} ${f === k ? on : off}`}>
            <span className={`h-2 w-2 rounded-full ${c.dot}`} />{t(c.label)}
          </button>) })}
      </div>

      {top.length > 0 && <>
        <h3 className={label}>{t({ fr: 'Projets phares', en: 'Flagship projects' })}</h3>
        <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{top.map((p) => <Card key={p.id} p={p} onOpen={open} />)}</AnimatePresence>
        </motion.div>
      </>}
      {rest.length > 0 && <>
        <h3 className={`${label} ${top.length ? 'mt-12' : ''}`}>{t({ fr: 'Autres projets', en: 'Other projects' })}</h3>
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{rest.map((p) => <Card key={p.id} p={p} onOpen={open} />)}</AnimatePresence>
        </motion.div>
      </>}

      {/* Visionneuse : flèches ou ← → pour passer d'un visuel à l'autre */}
      <AnimatePresence>
        {box && fig && (
          <motion.div role="dialog" aria-modal="true" aria-label={t(fig.alt)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16]/85 p-4 backdrop-blur-sm">
            <motion.figure initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="relative max-h-full max-w-5xl overflow-auto rounded-2xl bg-white p-4">
              <button autoFocus onClick={() => setBox(null)} aria-label={t({ fr: 'Fermer', en: 'Close' })} className="absolute right-3 top-3 z-10 rounded-full bg-[#101B2D] p-2 text-white"><X size={16} /></button>
              <img src={fig.src} alt={t(fig.alt)} className="max-h-[74vh] w-auto" />
              <figcaption className="mt-3 flex items-center gap-3 text-sm text-[#5B6678]">
                {box.figs.length > 1 && <span className="flex shrink-0 gap-1">
                  <button onClick={() => step(-1)} aria-label={t({ fr: 'Visuel précédent', en: 'Previous visual' })} className="rounded-full border border-[#F1DCE5] p-1.5 hover:bg-[#FCE7F3]"><ChevronLeft size={16} /></button>
                  <button onClick={() => step(1)} aria-label={t({ fr: 'Visuel suivant', en: 'Next visual' })} className="rounded-full border border-[#F1DCE5] p-1.5 hover:bg-[#FCE7F3]"><ChevronRight size={16} /></button>
                </span>}
                <span>{box.figs.length > 1 && <b className="mr-2 text-[#DB2777]">{box.i + 1}/{box.figs.length}</b>}{t(fig.caption)}</span>
              </figcaption>
            </motion.figure>
          </motion.div>)}
      </AnimatePresence>
    </Section>
  )
}
