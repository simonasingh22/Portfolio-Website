import { useEffect, useMemo, useState } from 'react'

export function useTypewriter(words, { typeMs = 55, pauseMs = 900 } = {}) {
  const safeWords = useMemo(
    () => (Array.isArray(words) && words.length ? words : ['Developer']),
    [words],
  )

  const [wordIdx, setWordIdx] = useState(0)
  const [sub, setSub] = useState(0)
  const [dir, setDir] = useState(1) // 1 typing, -1 deleting

  useEffect(() => {
    const current = safeWords[wordIdx] ?? ''

    const atEnd = sub >= current.length
    const atStart = sub <= 0

    let delay = typeMs
    if (dir === 1 && atEnd) delay = pauseMs
    if (dir === -1 && atStart) delay = 250

    const t = window.setTimeout(() => {
      if (dir === 1) {
        if (atEnd) setDir(-1)
        else setSub((s) => s + 1)
      } else {
        if (atStart) {
          setDir(1)
          setWordIdx((i) => (i + 1) % safeWords.length)
        } else setSub((s) => s - 1)
      }
    }, delay)

    return () => window.clearTimeout(t)
  }, [dir, pauseMs, safeWords, sub, typeMs, wordIdx])

  const current = safeWords[wordIdx] ?? ''
  return current.slice(0, sub)
}

