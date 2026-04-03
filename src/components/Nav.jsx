import { motion as Motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { MagneticButton } from './MagneticButton'
import {
  FiHome,
  FiUser,
  FiClock,
  FiGrid,
  FiAward,
  FiTool,
  FiMail,
} from 'react-icons/fi'

export function Nav() {
  const items = useMemo(
    () => [
      { id: 'home', label: 'Home', Icon: FiHome },
      { id: 'about', label: 'About', Icon: FiUser },
      { id: 'timeline', label: 'Timeline', Icon: FiClock },
      { id: 'skills', label: 'Skills', Icon: FiTool },
      { id: 'projects', label: 'Projects', Icon: FiGrid },
      { id: 'certifications', label: 'Certifications', Icon: FiAward },
      { id: 'contact', label: 'Contact', Icon: FiMail },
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
      {/* Mobile top bar (kept minimal) */}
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

      {/* Right-side icon nav for desktop/tablet */}
      <aside className="fixed right-6 top-1/4 z-50 hidden flex-col gap-3 md:flex items-center">
        <nav className="rounded-2xl glass-card p-2 flex flex-col items-center gap-2">
          {items.map((it) => (
            <MagneticButton
              key={it.id}
              as="button"
              onClick={() => jump(it.id)}
              title={it.label}
              aria-label={it.label}
              className={[
                'w-12 h-12 grid place-items-center rounded-full text-lg transition-all',
                active === it.id
                  ? 'bg-accent/14 text-text scale-105 shadow-soft'
                  : 'text-muted hover:bg-bg/10 hover:text-text',
              ].join(' ')}
            >
              <it.Icon />
            </MagneticButton>
          ))}
        </nav>

        <div className="mt-3">
          <MagneticButton
            as="a"
            href={`#contact`}
            title="Contact"
            className="w-12 h-12 grid place-items-center rounded-full bg-accent text-bg shadow-soft"
          >
            <FiMail />
          </MagneticButton>
        </div>
      </aside>
    </>
  )
}

