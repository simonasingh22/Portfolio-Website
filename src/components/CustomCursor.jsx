import { motion as Motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(true)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 800, damping: 45, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 800, damping: 45, mass: 0.3 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer:fine)')
    const apply = () => setEnabled(mq.matches)
    apply()
    mq.addEventListener?.('change', apply)
    return () => mq.removeEventListener?.('change', apply)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null

  // Animation intent: a spring-follow cursor that lags slightly behind the pointer,
  // creating a premium "inertia" feel without heavy per-frame work.
  return (
    <Motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
      style={{ x: sx, y: sy }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        {/* removed custom cursor visual */}
      </div>
    </Motion.div>
  )
}

