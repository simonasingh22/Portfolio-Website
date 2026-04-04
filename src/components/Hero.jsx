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
    <section id="home" className="relative pt-28">
      <div className="absolute inset-0 -z-10 bg-grid-fade" />

      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={stagger(0.12, 0.05)}
          initial="hidden"
          animate="show"
          className="grid items-center gap-10 md:grid-cols-2"
        >
          <Motion.div variants={fadeUp} className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/30 p-6 shadow-soft backdrop-blur-xl">
              <div className="absolute -left-12 -top-12 h-56 w-56 rounded-full bg-accent/10 blur-2xl" />
              <div className="absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-accent2/10 blur-2xl" />

              <div className="relative mx-auto aspect-square w-[min(340px,100%)]">
                <img
                  src={heroImg}
                  alt="Portrait"
                  className="h-full w-full rounded-2xl object-cover"
                  loading="eager"
                />

                <FloatingIcon
                  Icon={SiReact}
                  className="left-2 top-6 text-[#61dafb]"
                  delay={0}
                />
                <FloatingIcon
                  Icon={SiNodedotjs}
                  className="right-3 top-10 text-[#8cc84b]"
                  delay={0.2}
                />
                <FloatingIcon
                  Icon={SiMongodb}
                  className="bottom-8 left-4 text-[#10aa50]"
                  delay={0.4}
                />
                <FloatingIcon
                  Icon={SiExpress}
                  className="bottom-6 right-5 text-text/90"
                  delay={0.6}
                />
              </div>
            </div>
          </Motion.div>

          <Motion.div variants={fadeUp} className="text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-bg/20 px-3 py-1 text-sm text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Available for internships & projects
            </div>

            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-text md:text-5xl">
              {profile.name}
            </h1>

            <p className="mt-2 text-lg text-muted">
              {profile.role} — IIIrd year Computer Science student
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {/* <span className="text-sm text-muted">I build:</span> */}
              <span className="rounded-full border border-border/70 bg-card/30 px-3 py-1 text-sm text-text">
                <span className="text-accent">▸</span> {typed}
                <span className="ml-1 inline-block w-[10px] animate-pulse bg-text/70 align-middle">
                  &nbsp;
                </span>
              </span>
            </div>

            <p className="mt-4 max-w-xl text-pretty text-muted">
              {profile.tagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton
                as="button"
                onClick={() => scrollTo('projects')}
                className="rounded-2xl bg-text px-5 py-3 text-sm font-semibold text-bg shadow-soft hover:opacity-95"
              >
                View Projects
              </MagneticButton>
              <MagneticButton
                as="button"
                onClick={() => scrollTo('contact')}
                className="rounded-2xl border border-border/70 bg-bg/30 px-5 py-3 text-sm font-semibold text-text hover:bg-bg/45"
              >
                Contact Me
              </MagneticButton>
              <MagneticButton
                as="a"
                href={profile.contact.resumeUrl}
                className="rounded-2xl border border-border/70 bg-card/20 px-5 py-3 text-sm font-semibold text-text hover:bg-card/35"
              >
                Download Resume
              </MagneticButton>
            </div>

            <div className="mt-6">
              <div className="inline-flex w-fit rounded-2xl border border-border/70 bg-card/25 p-2 shadow-soft backdrop-blur-xl">
                <MagneticButton
                  as="button"
                  onClick={() => scrollTo('contact')}
                  className="rounded-xl bg-bg/40 px-4 py-2 text-sm font-semibold text-text hover:bg-bg/55"
                >
                  Get in touch
                </MagneticButton>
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

