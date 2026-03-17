export const fadeUp = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
  },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0.1) => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
})

