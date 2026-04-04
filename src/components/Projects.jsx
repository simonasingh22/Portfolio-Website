import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data/profile'
import { fadeUp, stagger } from '../lib/motion'
import { MagneticButton } from './MagneticButton'

export function Projects() {
  const projects = profile.projects ?? []
  const [open, setOpen] = useState(null)

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
        >
          <h2 className="text-3xl font-semibold text-text">Projects</h2>
          {/* <p className="mt-2 max-w-2xl text-muted">
            Hover for lift, click for details. Cards reveal with staggered motion
            as you scroll.
          </p> */}
        </Motion.div>

        <Motion.div
          variants={stagger(0.12, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
          className="mt-8 grid gap-6 md:grid-cols-2"
        >
          {projects.map((p) => (
            <Motion.button
              key={p.title}
              variants={fadeUp}
              onClick={() => setOpen(p)}
              className="group text-left"
            >
              <div className="h-full rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm text-muted">{p.period}</div>
                    <div className="mt-1 text-xl font-semibold text-text">
                      {p.title}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-border/70 bg-bg/25 px-3 py-1 text-xs text-muted">
                    Click
                  </div>
                </div>

                {p.image ? (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-border/60 bg-bg/10">
                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      loading="lazy"
                      className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : null}

                <p className="mt-3 text-muted">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech?.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border/70 bg-bg/20 px-3 py-1 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Motion.button>
          ))}
        </Motion.div>
      </div>

      <AnimatePresence>
        {open ? <ProjectModal project={open} onClose={() => setOpen(null)} /> : null}
      </AnimatePresence>
    </section>
  )
}

function ProjectModal({ project, onClose }) {
  return (
    <Motion.div
      className="fixed inset-0 z-[70] grid place-items-center bg-black/55 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <Motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-[min(760px,100%)] rounded-3xl border border-border/70 bg-bg/70 p-6 shadow-glow backdrop-blur-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm text-muted">{project.period}</div>
            <div className="mt-1 text-2xl font-semibold text-text">
              {project.title}
            </div>
          </div>
          <MagneticButton
            as="button"
            onClick={onClose}
            className="rounded-2xl border border-border/70 bg-card/25 px-3 py-2 text-sm text-text hover:bg-card/35"
          >
            Close
          </MagneticButton>
        </div>

        {project.image ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-border/60 bg-bg/10">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-56 w-full object-cover"
            />
          </div>
        ) : null}

        <p className="mt-3 text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech?.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/70 bg-card/25 px-3 py-1 text-xs text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-border/70 bg-card/20 p-4">
            <div className="text-sm font-semibold text-text">Highlights</div>
            <ul className="mt-2 list-disc pl-5 text-sm text-muted">
              {(project.highlights ?? []).map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card/20 p-4">
            <div className="text-sm font-semibold text-text">Links</div>
            <div className="mt-3 flex flex-wrap gap-3">
              <MagneticButton
                as="a"
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-border/70 bg-bg/30 px-4 py-2 text-sm font-semibold text-text hover:bg-bg/45"
              >
                <FiGithub /> GitHub
              </MagneticButton>
              {project.linkedinPost ? (
                <MagneticButton
                  as="a"
                  href={project.linkedinPost}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-border/70 bg-card/25 px-4 py-2 text-sm font-semibold text-text hover:bg-card/35"
                >
                  <FaLinkedinIn /> LinkedIn Post
                </MagneticButton>
              ) : null}
              <MagneticButton
                as="a"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-text px-4 py-2 text-sm font-semibold text-bg hover:opacity-95"
              >
                {/* <FiExternalLink /> Live Demo */}
              </MagneticButton>
            </div>
          </div>
        </div>
      </Motion.div>
    </Motion.div>
  )
}

