import { useEffect, useRef } from 'react'

export function MagneticButton({
  as: Comp = 'button',
  strength = 0.25,
  className = '',
  children,
  ...props
}) {
  const ref = useRef(null)
  const CompTag = Comp

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * strength
      const y = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const onLeave = () => {
      el.style.transform = 'translate3d(0,0,0)'
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])

  return (
    <CompTag
      ref={ref}
      className={[
        'btn-pill transition-transform duration-200 will-change-transform inline-flex items-center justify-center gap-2 select-none',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </CompTag>
  )
}

