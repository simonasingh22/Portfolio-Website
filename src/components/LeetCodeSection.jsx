import { motion as Motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { profile } from '../data/profile'
import { fadeUp } from '../lib/motion'

function getLeetCodeUsername() {
  try {
    const u = new URL(profile.contact.leetcode)
    const parts = u.pathname.split('/').filter(Boolean)
    // leetcode profile uses /u/<username>/
    if (parts[0] === 'u' && parts[1]) return parts[1]
    return parts[0] || 'SimonaSingh'
  } catch {
    return 'SimonaSingh'
  }
}

export function LeetCodeSection() {
  const username = getLeetCodeUsername()
  const leetUrl = profile.contact.leetcode

  return (
    <section id="leetcode" className="py-20">
      <div className="mx-auto w-[min(1100px,calc(100%-24px))]">
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20% 0px' }}
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl font-semibold text-text">LeetCode</h2>
              {/* <p className="mt-2 max-w-2xl text-muted">
                Coding activity, rank, and problems solved.
              </p> */}
            </div>
            <a
              href={leetUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-muted underline decoration-border/70 underline-offset-4 hover:text-text"
            >
              View profile
            </a>
          </div>
        </Motion.div>

        <div className="mt-8">
          <Card>
            <LeetCodeStats username={username} />
          </Card>
        </div>
      </div>
    </section>
  )
}

function LeetCodeStats({ username }) {
  const [state, setState] = useState({ status: 'idle', data: null })

  const endpoint = useMemo(
    () => `https://leetcode-stats.tashif.codes/${encodeURIComponent(username)}`,
    [username],
  )

  useEffect(() => {
    let alive = true
    setState({ status: 'loading', data: null })

    ;(async () => {
      try {
        const res = await fetch(endpoint)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        if (!alive) return
        setState({ status: 'ready', data: json })
      } catch {
        if (!alive) return
        setState({ status: 'error', data: null })
      }
    })()

    return () => {
      alive = false
    }
  }, [endpoint])

  if (state.status === 'loading' || state.status === 'idle') {
    return (
      <div className="rounded-2xl border border-border/60 bg-bg/15 p-4">
        <div className="h-4 w-40 animate-pulse rounded bg-card/40" />
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="h-12 animate-pulse rounded-xl bg-card/30" />
          <div className="h-12 animate-pulse rounded-xl bg-card/30" />
          <div className="h-12 animate-pulse rounded-xl bg-card/30" />
        </div>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="rounded-2xl border border-border/60 bg-bg/15 p-4 text-sm text-muted">
        Couldn’t load LeetCode stats right now.
      </div>
    )
  }

  const d = state.data || {}
  const totalSolved = Number(d.totalSolved ?? 0)
  const totalQuestions = Number(d.totalQuestions ?? 0)
  const rank = d.ranking ?? d.rank ?? '—'

  const calendar = normalizeCalendar(d.submissionCalendar)
  const { activeDays, maxStreak } = computeActivityStats(calendar)

  const solvedFormat =
    totalQuestions > 0 ? `${totalSolved}/${totalQuestions}` : `${totalSolved}/—`

  return (
    <div>
      <div className="text-sm text-muted">
        Problems solved:{' '}
        <span className="font-semibold text-text">{solvedFormat}</span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Stat label="Rank" value={rank} />
        <Stat label="Total active days" value={activeDays} />
        <Stat label="Max streak" value={maxStreak} />
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border/60 bg-bg/10 p-4">
        <ActivityHeatmap calendar={calendar} />
      </div>
    </div>
  )
}

function normalizeCalendar(raw) {
  // API typically returns an object: { "<unixSeconds>": "<countString>" }
  if (!raw || typeof raw !== 'object') return {}
  const out = {}
  for (const k of Object.keys(raw)) {
    const ts = Number(k)
    if (!Number.isFinite(ts)) continue
    out[ts] = Number(raw[k] ?? 0)
  }
  return out
}

function dayKeyFromUnixSeconds(sec) {
  const d = new Date(sec * 1000)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

function computeActivityStats(calendar) {
  const entries = Object.entries(calendar)
  const dayCounts = new Map()
  for (const [secStr, count] of entries) {
    const dayKey = dayKeyFromUnixSeconds(Number(secStr))
    dayCounts.set(dayKey, (dayCounts.get(dayKey) ?? 0) + Number(count || 0))
  }

  const activeDays = Array.from(dayCounts.values()).filter((c) => c > 0).length

  // max streak of consecutive active days
  const days = Array.from(dayCounts.keys()).sort((a, b) => a - b)
  let maxStreak = 0
  let current = 0
  let prev = null
  for (const day of days) {
    const isActive = (dayCounts.get(day) ?? 0) > 0
    if (!isActive) continue
    if (prev == null) {
      current = 1
    } else {
      const diffDays = Math.round((day - prev) / 86400000)
      current = diffDays === 1 ? current + 1 : 1
    }
    prev = day
    if (current > maxStreak) maxStreak = current
  }

  return { activeDays, maxStreak }
}

function ActivityHeatmap({ calendar }) {
  // Build a GitHub-like grid: last ~24 weeks (168 days), aligned to week columns.
  const weeks = 24
  const daysPerWeek = 7
  const totalDays = weeks * daysPerWeek

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Align start to the beginning of the week (Sunday)
  const end = today.getTime()
  const startDate = new Date(end - (totalDays - 1) * 86400000)
  const start = new Date(startDate)
  start.setDate(start.getDate() - start.getDay())
  start.setHours(0, 0, 0, 0)

  const dayCounts = new Map()
  for (const [secStr, count] of Object.entries(calendar)) {
    const dayKey = dayKeyFromUnixSeconds(Number(secStr))
    dayCounts.set(dayKey, (dayCounts.get(dayKey) ?? 0) + Number(count || 0))
  }

  const max = Math.max(1, ...Array.from(dayCounts.values()))

  const cells = []
  for (let i = 0; i < totalDays; i++) {
    const t = start.getTime() + i * 86400000
    const c = dayCounts.get(t) ?? 0
    const level = c <= 0 ? 0 : c / max
    cells.push({ t, c, level })
  }

  // Month labels under grid
  const monthLabels = []
  const monthSeen = new Set()
  for (let w = 0; w < weeks; w++) {
    const t = start.getTime() + w * 7 * 86400000
    const d = new Date(t)
    const m = d.getMonth()
    if (monthSeen.has(m)) continue
    monthSeen.add(m)
    monthLabels.push({ week: w, label: d.toLocaleString(undefined, { month: 'short' }) })
  }

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="text-sm text-muted">Activity</div>
        {/* <div className="text-xs text-muted/80">
          Darker means more submissions.
        </div> */}
      </div>

      <div className="mt-4 overflow-x-auto pb-2">
        <div className="inline-block">
          <div
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: weeks }).map((_, w) => (
              <div key={w} className="grid gap-1" style={{ gridTemplateRows: `repeat(${daysPerWeek}, 1fr)` }}>
                {Array.from({ length: daysPerWeek }).map((_, d) => {
                  const idx = w * daysPerWeek + d
                  const cell = cells[idx]
                  if (!cell) return <div key={d} />
                  const bg =
                    cell.level === 0
                      ? 'bg-card/20'
                      : cell.level < 0.25
                        ? 'bg-accent/25'
                        : cell.level < 0.55
                          ? 'bg-accent/45'
                          : 'bg-accent/70'
                  const title = `${new Date(cell.t).toLocaleDateString()} • ${cell.c} submissions`
                  return (
                    <div
                      key={d}
                      title={title}
                      className={[
                        'h-3 w-3 rounded-sm border border-border/40',
                        bg,
                      ].join(' ')}
                    />
                  )
                })}
              </div>
            ))}
          </div>

          <div className="relative mt-3 h-4">
            {monthLabels.map((m) => (
              <div
                key={`${m.week}-${m.label}`}
                className="absolute text-xs text-muted"
                style={{ left: `${(m.week / weeks) * 100}%` }}
              >
                {m.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/20 p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-text">{value}</div>
    </div>
  )
}

function Card({ children }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-card/20 p-6 shadow-soft backdrop-blur-xl">
      {children}
    </div>
  )
}

