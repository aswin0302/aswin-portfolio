import { motion } from 'motion/react'
import { EASE, STAGGER } from '../../lib/motion'

const mask = 'block overflow-hidden pb-[0.12em] mb-[-0.12em]'

/**
 * Headline revealed line by line behind a mask.
 * `lines` is an array — each item is one visual line on desktop.
 */
export function MaskLines({
  lines,
  as: Tag = 'h2',
  className = '',
  accent = [],
  lineClassNames = [],
  delay = 0,
  stagger = 0.09,
  onMount = false,
}) {
  const trigger = onMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } }

  return (
    <Tag className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className={`${mask} ${lineClassNames[i] ?? ''}`}>
          <motion.span
            className={`block ${accent.includes(i) ? 'text-accent' : ''}`}
            variants={{
              hidden: { y: '110%' },
              show: {
                y: '0%',
                transition: { duration: 1.1, ease: EASE, delay: delay + i * stagger },
              },
            }}
            {...trigger}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Heading whose words rise in sequence; wraps naturally at any width. */
export function MaskWords({ text, as: Tag = 'h2', className = '', delay = 0 }) {
  const words = text.split(' ')
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: STAGGER.words, delayChildren: delay } },
        }}
      >
        {words.map((word, i) => (
          <span key={i} className="mb-[-0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '110%' },
                show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
