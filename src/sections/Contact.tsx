import { Check, Copy, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Sin Formspree configurado: abre el cliente de correo con el mensaje ya escrito.
    if (!profile.formspreeId) {
      const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(t.contact.mailSubject)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const input =
    'w-full rounded-xl border border-border bg-surface px-4 py-3 text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

  return (
    <Section id="contact" eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-6">
          <div className="card p-6">
            <Mail className="mb-3 size-6 text-accent" aria-hidden />
            <a href={`mailto:${profile.email}`} className="break-all text-lg font-semibold hover:text-accent">
              {profile.email}
            </a>
            <button type="button" onClick={copyEmail} className="btn-secondary mt-4 w-full">
              {copied ? <Check className="size-4 text-emerald-500" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
            </button>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">{t.contact.findMe}</p>
            <SocialLinks />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="card space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t.contact.name}</span>
                <input name="name" required autoComplete="name" placeholder={t.contact.namePlaceholder} className={input} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t.contact.email}</span>
                <input name="email" type="email" required autoComplete="email" placeholder={t.contact.emailPlaceholder} className={input} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">{t.contact.message}</span>
              <textarea name="message" required rows={5} placeholder={t.contact.messagePlaceholder} className={`${input} resize-y`} />
            </label>

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full py-3">
              <Send className="size-4" aria-hidden />
              {status === 'sending' ? t.contact.sending : t.contact.send}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-400">{t.contact.success}</p>
              )}
              {status === 'error' && (
                <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-400">{t.contact.error}</p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
