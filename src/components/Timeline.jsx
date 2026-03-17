import { motion as Motion } from 'framer-motion'
import { profile } from '../data/profile'
import { fadeUp, stagger } from '../lib/motion'

export function Timeline() {
  const items = profile.experience ?? []
  const edu = profile.education ?? []

  return (
    <section id="timeline" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
        >
          <h2 className="text-3xl font-semibold text-text">Timeline</h2>
        </Motion.div>

        <div className="mt-8 flex flex-col gap-6 text-left">
          <TimelineColumn title="Education" items={edu} />
          <TimelineColumn title="Training" items={items} />
        </div>
      </div>
    </section>
  )
}

function TimelineColumn({ title, items }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl">
      <div className="text-lg font-semibold text-text">{title}</div>

      <Motion.ol
        variants={stagger(0.12, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-20% 0px' }}
        className="relative mt-5 space-y-5 border-l border-border/70 pl-6"
      >
        {items.map((it, idx) => (
          <Motion.li key={`${title}-${idx}`} variants={fadeUp} className="relative">
            <span className="absolute -left-[13px] top-1.5 h-4 w-4 rounded-full border border-border/70 bg-bg/60 shadow-[0_0_0_5px_rgb(var(--bg)/0.55)]" />
            <div className="rounded-2xl border border-border/70 bg-bg/15 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="font-semibold text-text">
                  {it.title ?? it.degree}
                </div>
                <div className="text-sm text-muted">{it.period ?? it.score}</div>
              </div>
              <div className="mt-1 text-sm text-muted">{it.org ?? it.school}</div>
              {it.location ? (
                <div className="mt-1 text-xs text-muted/90">{it.location}</div>
              ) : null}
              {Array.isArray(it.details) && it.details.length ? (
                <ul className="mt-3 list-disc pl-5 text-sm text-muted">
                  {it.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              ) : null}

              {it.certificateUrl ? (
                <div className="mt-4">
                  <a
                    href={it.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-xl border border-border/70 bg-card/25 px-3 py-2 text-sm font-semibold text-text hover:bg-card/35"
                  >
                    View certificate
                  </a>
                </div>
              ) : null}
            </div>
          </Motion.li>
        ))}
      </Motion.ol>
    </div>
  )
}
