import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'

/**
 * Lenis smooth scrolling for wheel/trackpad. Touch devices keep native
 * scrolling (syncTouch off). Disabled entirely under reduced motion.
 */
export function SmoothScroll({ children }) {
  const reduced = useReducedMotion()
  if (reduced) return children
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, syncTouch: false }}>
      {children}
    </ReactLenis>
  )
}
