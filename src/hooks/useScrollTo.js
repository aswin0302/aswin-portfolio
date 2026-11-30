import { useLenis } from 'lenis/react'
import { useCallback } from 'react'

/** Scroll to a selector, element or the top — via Lenis when it is running. */
export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (target, { immediate = false } = {}) => {
      const el =
        typeof target === 'string' ? document.querySelector(target) : target
      if (lenis) {
        lenis.scrollTo(el ?? 0, { immediate, force: true })
        return
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior = immediate || reduced ? 'auto' : 'smooth'
      if (el) el.scrollIntoView({ behavior })
      else window.scrollTo({ top: 0, behavior })
    },
    [lenis],
  )
}
