import { motion as Motion } from 'framer-motion'
import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { profile } from '../data/profile'
import { fadeUp } from '../lib/motion'
import { MagneticButton } from './MagneticButton'

export function Contact() {
  const [status, setStatus] = useState('idle') // idle | loading | success
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const links = [
    { label: profile.contact.email, href: `mailto:${profile.contact.email}`, Icon: FiMail },
    { label: profile.contact.phone, href: `tel:${profile.contact.phone}`, Icon: FiPhone },
    { label: 'LinkedIn', href: profile.contact.linkedin, Icon: FiLinkedin },
    { label: 'GitHub', href: profile.contact.github, Icon: FiGithub },
  ]

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 900))
    setStatus('success')
    setTimeout(() => setStatus('idle'), 1400)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
        >
          <h2 className="text-3xl font-semibold text-text">Contact</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Let’s build something great. This form includes focus animations and a
            loading/success micro-interaction.
          </p>
        </Motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl">
            <form onSubmit={onSubmit} className="space-y-4">
              <FloatingField
                label="Name"
                value={form.name}
                onChange={(v) => setForm((s) => ({ ...s, name: v }))}
              />
              <FloatingField
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm((s) => ({ ...s, email: v }))}
              />
              <FloatingField
                label="Message"
                textarea
                value={form.message}
                onChange={(v) => setForm((s) => ({ ...s, message: v }))}
              />

              <MagneticButton
                as="button"
                type="submit"
                disabled={status !== 'idle'}
                className={[
                  'w-full rounded-2xl px-5 py-3 text-sm font-semibold shadow-soft transition',
                  status === 'idle'
                    ? 'bg-text text-bg hover:opacity-95'
                    : status === 'loading'
                      ? 'bg-text/70 text-bg'
                      : 'bg-accent/60 text-bg',
                ].join(' ')}
              >
                <Motion.span
                  initial={false}
                  animate={
                    status === 'loading'
                      ? { opacity: 1 }
                      : status === 'success'
                        ? { opacity: 1 }
                        : { opacity: 1 }
                  }
                >
                  {status === 'loading'
                    ? 'Sending…'
                    : status === 'success'
                      ? 'Sent!'
                      : 'Send message'}
                </Motion.span>
              </MagneticButton>
            </form>
          </div>

          <div className="rounded-3xl border border-border/70 bg-bg/15 p-6 shadow-soft backdrop-blur-xl">
            <div className="text-lg font-semibold text-text">Reach me</div>
            <div className="mt-4 grid gap-3">
              {links.map(({ label, href, Icon }) => (
                // ensure `Icon` counts as used (ESLint treats JSX differently for args)
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/20 px-4 py-3 text-sm text-muted hover:bg-card/30 hover:text-text"
                >
                  <span className="inline-flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-border/70 bg-bg/25 text-text">
                      {(() => {
                        const IconComp = Icon
                        return <IconComp />
                      })()}
                    </span>
                    <span className="truncate">{label}</span>
                  </span>
                  <span className="text-xs text-muted group-hover:text-text">
                    Open
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FloatingField({
  label,
  type = 'text',
  textarea = false,
  value,
  onChange,
}) {
  const Comp = textarea ? 'textarea' : 'input'
  const active = Boolean(value)

  return (
    <label className="group relative block">
      <span
        className={[
          'pointer-events-none absolute left-4 top-3 origin-left text-sm text-muted transition',
          active
            ? 'translate-y-[-12px] scale-90 text-text'
            : 'translate-y-0 scale-100',
          'group-focus-within:translate-y-[-12px] group-focus-within:scale-90 group-focus-within:text-text',
        ].join(' ')}
      >
        {label}
      </span>

      <Comp
        type={textarea ? undefined : type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={textarea ? 4 : undefined}
        className="w-full rounded-2xl border border-border/70 bg-bg/25 px-4 pb-3 pt-6 text-sm text-text outline-none transition focus:border-accent/70 focus:bg-bg/35"
      />
    </label>
  )
}

