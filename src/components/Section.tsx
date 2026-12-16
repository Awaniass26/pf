import type { ReactNode } from 'react'
import Reveal from './Reveal'
export default function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode }) {
  return <section id={id} className="mx-auto max-w-6xl px-5 py-20"><Reveal><p className="mb-3 text-xs uppercase font-semibold tracking-[0.18em] text-rose">{eyebrow}</p><h2 className="mb-10 font-display text-4xl md:text-6xl">{title}</h2></Reveal>{children}</section>
}
