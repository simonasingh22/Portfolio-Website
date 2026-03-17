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
      // { id: 'github', label: 'GitHub' },
      // { id: 'leetcode', label: 'LeetCode' },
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

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed left-0 right-0 top-4 z-50 mx-auto w-[min(1100px,calc(100%-24px))]">
      <Motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border/70 bg-card/35 px-3 py-2 shadow-glow backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => jump('home')}
            className="rounded-xl px-3 py-2 text-sm font-semibold tracking-wide text-text"
          >
            Simona
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <MagneticButton
                key={it.id}
                as="button"
                onClick={() => jump(it.id)}
                className={[
                  'relative rounded-xl px-3 py-2 text-sm text-muted hover:text-text',
                  active === it.id ? 'text-text' : '',
                ].join(' ')}
              >
                {active === it.id ? (
                  <Motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-xl border border-border/70 bg-bg/30"
                    transition={{ type: 'spring', stiffness: 600, damping: 40 }}
                  />
                ) : null}
                {it.label}
              </MagneticButton>
            ))}
          </div>

          <MagneticButton
            as="button"
            onClick={() => jump('contact')}
            className="rounded-xl border border-border/70 bg-bg/30 px-3 py-2 text-sm font-semibold text-text hover:bg-bg/45"
          >
            Get in touch
          </MagneticButton>
        </div>
      </Motion.nav>
    </div>
  )
}

