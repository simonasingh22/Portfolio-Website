import { motion as Motion } from 'framer-motion'
import { profile } from '../data/profile'
import { fadeUp } from '../lib/motion'

function getGithubUsername() {
  try {
    const u = new URL(profile.contact.github)
    const parts = u.pathname.split('/').filter(Boolean)
    return parts[0] || 'your-username'
  } catch {
    return 'your-username'
  }
}

export function GitHubSection() {
  const username = getGithubUsername()

  return (
    <section id="github" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
        >
          <h2 className="text-3xl font-semibold text-text">GitHub</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Live stats and contribution graph (rendered as images for performance).
          </p>
        </Motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <div className="text-sm font-semibold text-text">Stats</div>
            <img
              className="mt-3 w-full rounded-2xl border border-border/60"
              alt="GitHub stats"
              loading="lazy"
              src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&hide_border=true&theme=transparent`}
            />
          </Card>
          <Card>
            <div className="text-sm font-semibold text-text">Top languages</div>
            <img
              className="mt-3 w-full rounded-2xl border border-border/60"
              alt="Top languages"
              loading="lazy"
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&hide_border=true&theme=transparent`}
            />
          </Card>
        </div>
      </div>
    </section>
  )
}

function Card({ children }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl">
      {children}
    </div>
  )
}

