import { motion as Motion } from 'framer-motion'
import { profile } from '../data/profile'
import { fadeUp, stagger } from '../lib/motion'

export function Certifications() {
  const certs = profile.certificates ?? []
  if (!certs.length) return null

  return (
    <section id="certifications" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
        >
          <h2 className="text-3xl font-semibold text-text">Certifications</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Verified certificates and completion links.
          </p>
        </Motion.div>

        <Motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
          className="mt-8 grid gap-4 md:grid-cols-2"
        >
          {certs.map((c) => (
            <Motion.div
              key={`${c.title}-${c.year}`}
              variants={fadeUp}
              className="flex items-start justify-between gap-4 rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl"
            >
              <div>
                <div className="text-lg font-semibold text-text">{c.title}</div>
                <div className="mt-2 text-sm text-muted">
                  {c.issuer} • {c.year}
                </div>
              </div>

              {c.url ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-2xl border border-border/70 bg-bg/25 px-4 py-2 text-sm font-semibold text-text hover:bg-bg/40"
                >
                  View
                </a>
              ) : (
                <span className="shrink-0 rounded-2xl border border-border/70 bg-bg/15 px-4 py-2 text-sm text-muted">
                  Add link
                </span>
              )}
            </Motion.div>
          ))}
        </Motion.div>
      </div>
    </section>
  )
}

