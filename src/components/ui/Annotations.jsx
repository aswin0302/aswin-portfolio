/* The annotation motif: frame labels, selection boxes and redlines,
   borrowed from design tools. Use sparingly — one or two per section. */
import { Frame } from 'lucide-react'
import { motion } from 'motion/react'
import { EASE } from '../../lib/motion'

/** Small tag like a Figma frame name: "▢ EMS / Dashboard" */
export function FrameLabel({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-accent ${className}`}>
      <Frame size={12} strokeWidth={2} aria-hidden="true" />
      {children}
    </span>
  )
}

/** Pill tag for categories. */
export function Tag({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-rule px-3 py-1 text-[13px] text-muted ${className}`}>
      {children}
    </span>
  )
}

const handle = 'absolute size-[7px] border border-blue bg-white'

/**
 * Selection outline with corner handles. `show`: 'always' | 'hover'
 * (hover relies on a parent with the `group` class).
 */
export function Selection({ show = 'always', inset = 'inset-0', className = '' }) {
  const visibility =
    show === 'hover'
      ? 'opacity-0 transition-opacity duration-300 group-hover:opacity-100'
      : 'opacity-100'
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${inset} border border-blue ${visibility} ${className}`}>
      <span className={`${handle} -left-1 -top-1`} />
      <span className={`${handle} -right-1 -top-1`} />
      <span className={`${handle} -bottom-1 -left-1`} />
      <span className={`${handle} -bottom-1 -right-1`} />
    </span>
  )
}

/** Spacing measurement line ├── 24 ──┤ that draws itself in. */
export function Redline({ label = '24', delay = 0, className = '' }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`flex items-center text-accent ${className}`}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1, delay, ease: EASE }}
      style={{ transformOrigin: 'left' }}
    >
      <span className="h-2.5 w-px bg-current" />
      <span className="h-px flex-1 bg-current" />
      <span className="px-2 font-mono text-[11px]">{label}</span>
      <span className="h-px flex-1 bg-current" />
      <span className="h-2.5 w-px bg-current" />
    </motion.div>
  )
}
