import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Fragment, useRef } from 'react'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

/** Paragraph whose words fill from faint to full as it scrolls through view. */
export function ScrollFillText({ text, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')

  if (reduced) return <p className={className}>{text}</p>

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>{' '}
          </Fragment>
        ))}
      </span>
    </p>
  )
}
