import { motion as Motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { MagneticButton } from './MagneticButton'

export function Nav() {
  const items = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'timeline', label: 'Timeline' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'certifications', label: 'Certifications' },
      { id: 'contact', label: 'Contact' },
    ],
    [],
  )

  const [active, setActive] = useState('home')

  useEffect(() => {
    const ids = items.map((i) => i.id)
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0.1, 0.2, 0.3] },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="md:hidden fixed left-4 right-4 top-4 z-50 mx-auto rounded-2xl glass-card px-3 py-2 shadow-glow backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <button onClick={() => jump('home')} className="text-sm font-semibold text-text">
            Simona
          </button>
          <div className="flex items-center gap-2">
            <MagneticButton
              as="button"
              onClick={() => jump('projects')}
              className="rounded-lg px-3 py-1 text-sm text-muted"
            >
              Projects
            </MagneticButton>
            <MagneticButton
              as="button"
              onClick={() => jump('contact')}
              className="rounded-lg bg-accent/10 px-3 py-1 text-sm font-semibold text-text"
            >
              Contact
            </MagneticButton>
          </div>
        </div>
      </Motion.nav>

      <aside className="fixed left-6 top-1/4 z-50 hidden flex-col gap-4 md:flex">
        <div className="rounded-xl px-3 py-2 text-sm font-semibold tracking-wide text-text">
          <button onClick={() => jump('home')} className="text-lg font-bold">Simona</button>
        </div>

        <nav className="rounded-2xl glass-card p-2">
          <ul className="flex flex-col items-start gap-2">
            {items.map((it) => (
              <li key={it.id} className="w-full">
                <MagneticButton
                  as="button"
                  onClick={() => jump(it.id)}
                  className={[
                    'w-full text-left rounded-full px-3 py-2 text-sm transition-colors',
                    active === it.id
                      ? 'bg-accent/12 text-text font-semibold'
                      : 'text-muted hover:bg-bg/10 hover:text-text',
                  ].join(' ')}
                >
                  {it.label}
                </MagneticButton>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-4 rounded-2xl glass-card p-2">
          <MagneticButton
            as="button"
            onClick={() => jump('contact')}
            className="rounded-lg bg-accent/10 px-3 py-1 text-sm font-semibold text-text"
          >
            Contact
          </MagneticButton>
        </div>
      </aside>
    </>
  )
}

