import { Suspense, lazy } from 'react'
import { motion as Motion } from 'framer-motion'
import { profile } from '../data/profile'
import { fadeUp } from '../lib/motion'

const Skills3D = lazy(() => import('./Skills3D'))

export function Skills() {
  return (
    <section id="skills" className="relative py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
          className="flex items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl font-semibold text-text">Skills</h2>
          </div>
          <br></br>
          <div className="hidden md:block">
            <div className="rounded-2xl border border-border/70 bg-card/20 px-4 py-2 text-sm text-muted">
              Core: {profile.skills.core.join(' • ')}
            </div>
          </div>
        </Motion.div>
        <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="overflow-hidden rounded-3xl border border-border/70 bg-card/20 shadow-soft backdrop-blur-xl">
            <div className="h-[420px] w-full">
              <Suspense fallback={<SkillsFallback />}>
                <Skills3D />
              </Suspense>
            </div>
          </div>

          <div className="rounded-3xl border border-border/70 bg-bg/15 p-6 shadow-soft backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-text">Toolbox</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.skills.other.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border/70 bg-card/25 px-3 py-1 text-sm text-muted hover:border-accent/60 hover:text-text"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillsFallback() {
  return (
    <div className="grid h-full place-items-center">
      <div className="rounded-2xl border border-border/70 bg-bg/20 px-4 py-2 text-sm text-muted">
        Loading 3D skills…
      </div>
    </div>
  )
}

