import { useReducedMotion } from 'motion/react'
import { useMediaQuery } from './useMediaQuery'

/**
 * Parallax intensity per breakpoint:
 * desktop 1 · laptop 0.7 · tablet 0.4 · mobile 0.25 · reduced motion 0
 */
export function useParallaxScale() {
  const reduced = useReducedMotion()
  const xl = useMediaQuery('(min-width: 1280px)')
  const lg = useMediaQuery('(min-width: 1024px)')
  const md = useMediaQuery('(min-width: 768px)')
  if (reduced) return 0
  if (xl) return 1
  if (lg) return 0.7
  if (md) return 0.4
  return 0.25
}
