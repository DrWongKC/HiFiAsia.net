import { useEffect, useState } from 'react'

function calculateScrollProgress(): number {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight
  if (scrollableHeight <= 0) {
    return 0
  }

  const ratio = window.scrollY / scrollableHeight
  return Math.min(1, Math.max(0, ratio))
}

/**
 * Tracks normalized reading scroll progress `[0, 1]` using a passive listener.
 */
export function useReadingProgress(): number {
  const [progress, setProgress] = useState<number>(0)

  useEffect(() => {
    function updateProgress(): void {
      setProgress(calculateScrollProgress())
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return progress
}
