import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether the viewport has scrolled past `threshold` pixels.
 * Uses a passive scroll listener batched via requestAnimationFrame and only
 * updates React state when the boolean threshold is crossed, preventing
 * per-pixel re-renders during scroll.
 */
export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > threshold : false
  )
  const ticking = useRef(false)

  useEffect(() => {
    function handleScroll() {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(() => {
        const next = window.scrollY > threshold
        setScrolled((prev) => (prev === next ? prev : next))
        ticking.current = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}
