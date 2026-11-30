import { motion } from 'motion/react'
import { DURATION, EASE, STAGGER } from '../../lib/motion'

/** Fade + rise on enter. Under reduced motion only the fade remains. */
export function Reveal({ as = 'div', delay = 0, y = 24, amount = 0.25, className, children, ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: DURATION.reveal, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

const groupVariants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER.blocks } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.reveal, ease: EASE } },
}

/** Parent that staggers its <StaggerItem> children into view. */
export function Stagger({ as = 'div', amount = 0.2, className, children, ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({ as = 'div', className, children, ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp className={className} variants={itemVariants} {...rest}>
      {children}
    </Comp>
  )
}
