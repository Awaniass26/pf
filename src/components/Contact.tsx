import { useState, type FormEvent } from 'react'
import { Check, Copy, Loader2, Mail, Send } from 'lucide-react'
import { Github, Linkedin } from './Brand'
import { useT, type Bi } from '../i18n'
import { LINKS } from '../data'
import { GLASS } from './ui'
import Section from './Section'

/** Clé d'accès Web3Forms : publique par conception (elle ne permet que d'envoyer vers ta boîte). Surchargée par VITE_WEB3FORMS_KEY si définie. */
const KEY: string | undefined = import.meta.env.VITE_WEB3FORMS_KEY || '83e59d29-bc5f-4721-aab0-3adb28bb4251'
type State = { kind: 'idle' | 'sending' | 'ok' | 'error'; msg?: Bi }

export default function Contact() {
  const t = useT(); const [st, setSt] = useState<State>({ kind: 'idle' }); const [copied, setCopied] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget, f = new FormData(form)
    if (f.get('botcheck')) return // champ piège anti-spam
    const nom = String(f.get('nom') || '').trim(), mail = String(f.get('mail') || '').trim(), texte = String(f.get('texte') || '').trim()
    if (!nom || !/^\S+@\S+\.\S+$/.test(mail) || texte.length < 10) { setSt({ kind: 'error', msg: { fr: 'Merci de remplir tous les champs, avec un email valide et un message d’au moins 10 caractères.', en: 'Please fill every field with a valid email and a message of at least 10 characters.' } }); return }
    if (!KEY) { // repli : client mail
      setSt({ kind: 'idle', msg: { fr: 'Ouverture de votre application mail…', en: 'Opening your email app…' } })
      window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('Portfolio — ' + nom)}&body=${encodeURIComponent(texte + '\n\n' + mail)}`
      return
    }
    setSt({ kind: 'sending' })
    try {
      // FormData (requête « simple ») : pas de pré-vérification CORS, contrairement au JSON
      const body = new FormData()
      Object.entries({ access_key: KEY, subject: `Portfolio — message de ${nom}`, from_name: 'Portfolio Awa Seyni Niass', name: nom, email: mail, message: texte }).forEach(([k, v]) => body.append(k, v))
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body })
      const d = await r.json().catch(() => ({}))
      if (!r.ok || !d.success) throw new Error(d.message || r.statusText)
      form.reset(); setSt({ kind: 'ok', msg: { fr: 'Merci ! Votre message est bien parti, je vous réponds rapidement.', en: 'Thank you! Your message has been sent, I’ll reply soon.' } })
    } catch {
      setSt({ kind: 'error', msg: { fr: 'L’envoi a échoué. Vous pouvez m’écrire directement à l’adresse ci-contre.', en: 'Sending failed. You can email me directly at the address shown.' } })
    }
  }
  const copy = async () => { try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* presse-papiers indisponible */ } }
  const inp = 'w-full rounded-xl border border-slate-200/80 bg-card/80 px-4 py-3 dark:border-white/10'
  return (
    <Section id="contact" eyebrow="Contact" title={<>{t({ fr: 'Travaillons', en: 'Let’s work' })} <span className="italic text-em">{t({ fr: 'ensemble', en: 'together' })}</span></>}>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-3 text-mut">
          <p>{t({ fr: 'Ouverte aux stages, alternances et collaborations Data & IA. Dakar, Sénégal.', en: 'Open to internships, work-study and Data & AI collaborations. Dakar, Senegal.' })}</p>
          <div className="flex flex-wrap items-center gap-2">
            <a className="flex items-center gap-2 hover:text-em" href={`mailto:${LINKS.email}`}><Mail size={17} />{LINKS.email}</a>
            <button type="button" onClick={copy} className="inline-flex items-center gap-1 rounded-full border border-slate-300/80 px-2.5 py-0.5 text-xs hover:border-em hover:text-em dark:border-white/15" aria-label={t({ fr: 'Copier l’adresse email', en: 'Copy the email address' })}>
              {copied ? <><Check size={12} />{t({ fr: 'Copiée', en: 'Copied' })}</> : <><Copy size={12} />{t({ fr: 'Copier', en: 'Copy' })}</>}
            </button>
          </div>
          <a className="flex items-center gap-2 hover:text-em" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a>
          <a className="flex items-center gap-2 hover:text-em" href={LINKS.github} target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a>
        </div>
        <form onSubmit={submit} noValidate className={`${GLASS} grid gap-3 rounded-3xl p-5 md:p-6`}>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
          <label className="grid gap-1 text-sm">{t({ fr: 'Nom', en: 'Name' })}<input className={inp} name="nom" autoComplete="name" required /></label>
          <label className="grid gap-1 text-sm">Email<input className={inp} name="mail" type="email" autoComplete="email" required /></label>
          <label className="grid gap-1 text-sm">Message<textarea className={inp} name="texte" rows={5} required /></label>
          <button disabled={st.kind === 'sending'} className="inline-flex items-center justify-center gap-2 rounded-full bg-em px-6 py-3 font-bold text-white dark:text-[#0F0A14] hover:brightness-110 disabled:opacity-60" type="submit">
            {st.kind === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}{st.kind === 'sending' ? t({ fr: 'Envoi…', en: 'Sending…' }) : t({ fr: 'Envoyer', en: 'Send' })}
          </button>
          <p role="status" className={`min-h-6 text-sm ${st.kind === 'ok' ? 'text-em' : st.kind === 'error' ? 'text-orange-700 dark:text-orange-400' : 'text-mut'}`}>{st.msg ? t(st.msg) : ''}</p>
        </form>
      </div>
    </Section>
  )
}
