import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { GitHubSection } from './components/GitHubSection'
import { Hero } from './components/Hero'
import { LeetCodeSection } from './components/LeetCodeSection'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <CustomCursor />
      <Nav />

      <main className="ml-0 md:ml-40 pb-16">
        <Hero />
        <div className="mx-auto w-[min(1100px,calc(100%-48px))]">
          <About />
          <Timeline />
          <Skills />
          <Projects />
          <GitHubSection />
          <LeetCodeSection />
          <Certifications />
          <Contact />
        </div>
      </main>

      <footer className="border-t border-border/70 bg-card/10">
        <div className="mx-auto flex w-[min(1100px,calc(100%-24px))] items-center justify-between gap-3 py-8 text-sm text-muted">
          <span>© {new Date().getFullYear()} Simona Singh</span>
        </div>
      </footer>
    </div>
  )
}
