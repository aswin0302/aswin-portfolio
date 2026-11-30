import { motion, useReducedMotion } from 'motion/react'
import { EASE } from '../../lib/motion'

const FROM = {
  bottom: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}

/** Wipes content into view with a clip-path. Reduced motion → simple fade. */
export function ClipReveal({ from = 'bottom', delay = 0, className, children }) {
  const reduced = useReducedMotion()
  const hidden = reduced ? { opacity: 0 } : { clipPath: FROM[from] }
  const shown = reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0.4 : 1.2, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
