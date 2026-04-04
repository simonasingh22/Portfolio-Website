import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import animeGirl from '../assets/WhatsApp Image 2026-03-17 at 9.56.48 PM.jpeg'
import { fadeUp } from '../lib/motion'

export function About() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -24])

  return (
    <section id="about" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
          className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl">
            <Motion.img
              style={{ y }}
              src={animeGirl}
              alt="Anime girl illustration"
              className="aspect-square w-full rounded-2xl object-cover opacity-95"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-border/30" />
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-text">About</h2>
            <Motion.p
              className="mt-3 max-w-2xl text-pretty text-muted"
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              Turning ideas into interactive digital experiences —I’m a MERN stack developer who is passionate about building scalable, high-performance web applications and crafting seamless, user-focused experiences. With a strong foundation in end-to-end development, I focus on performance, scalability, and solving real-world problems through impactful applications.
            </Motion.p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <InfoCard
                title="What I Focus On"
                items={[
                  'Solving real-world problems',
                  'Reusable component systems',
                  'Readable backend architecture',
                ]}
              />
              <InfoCard
                title="Currently"
                items={[
                  'Building MERN projects',
                  'Practicing DSA regularly',
                  'Exploring 3D on the web',
                ]}
              />
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

function InfoCard({ title, items }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-bg/15 p-5 shadow-soft backdrop-blur-xl">
      <div className="text-sm font-semibold text-text">{title}</div>
      <ul className="mt-3 list-disc pl-5 text-sm text-muted">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  )
}

