/**
 * Infinite horizontal marquee (CSS only). Decorative — pass content that is
 * also available elsewhere on the page. Stops under reduced motion.
 */
export function Marquee({ children, duration = 40, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className="animate-marquee flex w-max" style={{ '--marquee-duration': `${duration}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  )
}
