import { MaskWords } from '../motion/SplitText'
import { Reveal } from '../motion/Reveal'

/** A chapter of the page. `tone` sets background + all tone-aware colours. */
export function Section({ id, tone = 'paper', as: Tag = 'section', className = '', children, ...rest }) {
  return (
    <Tag id={id} className={`tone-${tone} relative ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function Container({ className = '', children }) {
  return <div className={`container-x ${className}`}>{children}</div>
}

/** Section label row: "(03) — Selected Work" with a hairline. */
export function SectionLabel({ index, children, className = '' }) {
  return (
    <Reveal y={12} className={`flex items-center gap-4 ${className}`}>
      {index && <span className="label text-accent">({index})</span>}
      <span className="label text-muted">{children}</span>
      <span className="h-px flex-1 bg-rule" aria-hidden="true" />
    </Reveal>
  )
}

/** Label + large heading + optional description. */
export function SectionIntro({ index, label, title, description, aside, className = '' }) {
  return (
    <div className={className}>
      <SectionLabel index={index}>{label}</SectionLabel>
      <div className="mt-10 grid-editorial gap-y-6 md:mt-14">
        <MaskWords text={title} className="col-span-4 text-h1 md:col-span-8 lg:col-span-7" />
        {(description || aside) && (
          <Reveal
            delay={0.15}
            className="col-span-4 self-end text-muted md:col-span-6 lg:col-span-4 lg:col-start-9"
          >
            {description && <p>{description}</p>}
            {aside}
          </Reveal>
        )}
      </div>
    </div>
  )
}
