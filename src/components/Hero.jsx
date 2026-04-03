import { motion as Motion } from 'framer-motion'
import { SiExpress, SiMongodb, SiNodedotjs, SiReact } from 'react-icons/si'
// use remote assets saved from reference site
const heroBg = '/src/assets/remote/remote_img_1.png'
import { profile } from '../data/profile'
import { fadeUp, stagger } from '../lib/motion'
import { useTypewriter } from '../lib/useTypewriter'
import { MagneticButton } from './MagneticButton'

export function Hero() {
  const typed = useTypewriter(profile.hero.typing, { typeMs: 55, pauseMs: 900 })

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-[82vh] flex items-center justify-center text-center hero-section"
      style={{
        backgroundImage: `linear-gradient(rgba(4,8,6,0.58), rgba(4,8,6,0.48)), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 -z-10" />

      <div className="mx-auto container-wide py-24">
        <Motion.div variants={stagger(0.12, 0.05)} initial="hidden" animate="show">
          <Motion.h1 variants={fadeUp} className="serif-title text-6xl md:text-7xl text-white">
            {profile.name}
          </Motion.h1>

          <Motion.p variants={fadeUp} className="mt-4 max-w-2xl mx-auto text-xl text-white/85">
            {profile.tagline}
          </Motion.p>

          <Motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-6">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white/30 shadow-soft">
              <img src="/src/assets/remote/remote_img_5.png" alt="thumb-1" className="w-full h-full object-cover" />
            </div>
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white/30 shadow-soft">
              <img src="/src/assets/remote/remote_img_6.png" alt="thumb-2" className="w-full h-full object-cover" />
            </div>
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white/30 shadow-soft">
              <img src="/src/assets/remote/remote_img_7.png" alt="thumb-3" className="w-full h-full object-cover" />
            </div>
          </Motion.div>

          <Motion.div variants={fadeUp} className="mt-6 flex items-center justify-center gap-4">
            <div className="grid place-items-center w-12 h-12 rounded-full bg-white/6 border border-white/20 text-white text-xl shadow-soft">
              <SiReact />
            </div>
            <div className="grid place-items-center w-12 h-12 rounded-full bg-white/6 border border-white/20 text-white text-xl shadow-soft">
              <SiNodedotjs />
            </div>
            <div className="grid place-items-center w-12 h-12 rounded-full bg-white/6 border border-white/20 text-white text-xl shadow-soft">
              <SiMongodb />
            </div>
            <div className="grid place-items-center w-12 h-12 rounded-full bg-white/6 border border-white/20 text-white text-xl shadow-soft">
              <SiExpress />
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

