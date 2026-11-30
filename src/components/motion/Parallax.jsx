import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { useParallaxScale } from '../../hooks/useParallaxScale'

/**
 * Moves its children vertically as the element crosses the viewport.
 * `distance` (px, desktop) — positive drifts up, negative drifts down.
 * Intensity is scaled per breakpoint and disabled under reduced motion.
 */
export function Parallax({ distance = 60, className, style, children }) {
  const ref = useRef(null)
  const scale = useParallaxScale()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [distance * scale, -distance * scale])

  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  )
}

/** An image that drifts inside its own frame (the frame stays still). */
export function ParallaxImage({ src, alt, width, height, className = '', loading = 'lazy', ...rest }) {
  const ref = useRef(null)
  const scale = useParallaxScale()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-4 * scale}%`, `${4 * scale}%`])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className="h-full w-full object-cover"
        style={{ y, scale: 1 + 0.09 * scale }}
        {...rest}
      />
    </div>
  )
}
