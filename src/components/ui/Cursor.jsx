import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer } from '../../hooks/useMediaQuery'

/**
 * Contextual cursor label ("View", "Zoom", "Next") that follows the mouse
 * over elements with a `data-cursor` attribute. Mouse devices only;
 * the native cursor is never hidden.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [label, setLabel] = useState(null)

  useEffect(() => {
    if (!fine) return
    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null
      setLabel(target ? target.getAttribute('data-cursor') : null)
    }
    const onLeave = () => setLabel(null)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [fine, x, y])

  if (!fine) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80]"
      style={{ x: reduced ? x : sx, y: reduced ? y : sy }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <AnimatePresence>
          {label && (
            <motion.span
              key="cursor"
              className="flex size-20 items-center justify-center rounded-full bg-blue-strong text-sm font-medium text-white shadow-lg"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
