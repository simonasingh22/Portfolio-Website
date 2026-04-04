import { motion as Motion } from 'framer-motion'
import { SiExpress, SiMongodb, SiNodedotjs, SiReact } from 'react-icons/si'
import heroImg from '../assets/hero.png'
import { profile } from '../data/profile'
import { fadeUp, stagger } from '../lib/motion'
import { useTypewriter } from '../lib/useTypewriter'
import { MagneticButton } from './MagneticButton'

export function Hero() {
  const typed = useTypewriter(profile.hero.typing, { typeMs: 55, pauseMs: 900 })

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 -z-10 bg-grid-fade" />

      <div className="mx-auto w-[min(1100px,calc(100%-48px))] py-12">
        <Motion.div
          variants={stagger(0.12, 0.05)}
          initial="hidden"
          animate="show"
          className="grid gap-8 md:grid-cols-12 items-center"
        >
          <Motion.div variants={fadeUp} className="md:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-bg/10 px-3 py-1 text-sm text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Available for internships & projects
            </div>

            <h1 className="display-title text-text">{profile.name}</h1>

            <p className="mt-3 text-lg text-muted max-w-2xl">
              {profile.role} — IIIrd year Computer Science student
            </p>

            <p className="mt-6 max-w-2xl text-pretty text-muted">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 items-center">
              <MagneticButton
                as="button"
                onClick={() => scrollTo('projects')}
                className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-bg shadow-soft"
              >
                View Projects
              </MagneticButton>

              <MagneticButton
                as="button"
                onClick={() => scrollTo('contact')}
                className="rounded-full border border-border/60 bg-bg/10 px-4 py-2 text-sm font-semibold text-text"
              >
                Contact Me
              </MagneticButton>

              <MagneticButton
                as="a"
                href={profile.contact.resumeUrl}
                className="rounded-full border border-border/60 px-4 py-2 text-sm font-semibold text-text"
              >
                Download Resume
              </MagneticButton>
            </div>
          </Motion.div>

          <Motion.div variants={fadeUp} className="md:col-span-5">
            <div className="relative mx-auto w-[min(420px,100%)]">
              <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/25 p-4 glass-card">
                <img
                  src={heroImg}
                  alt="Portrait"
                  className="h-full w-full rounded-2xl object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  )
}

function FloatingIcon({ Icon, className = '', delay = 0 }) {
  const IconComp = Icon
  return (
    <Motion.div
      className={[
        'absolute grid h-12 w-12 place-items-center rounded-2xl border border-border/60 bg-bg/35 shadow-soft backdrop-blur-xl',
        className,
      ].join(' ')}
      initial={{ opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay }}
    >
      <Motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
        transition={{
          duration: 3.6,
          ease: 'easeInOut',
          repeat: Infinity,
          delay,
        }}
        className="text-2xl"
      >
        <IconComp />
      </Motion.div>
    </Motion.div>
  )
}

