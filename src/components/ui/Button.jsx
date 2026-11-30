import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

const VARIANTS = {
  primary: 'bg-blue-strong text-white hover:bg-ink',
  inverse: 'bg-white text-ink hover:bg-paper',
  outline: 'border border-rule text-fg hover:border-current',
}

/**
 * Pill button. `to` → internal route, `href` → external link, else <button>.
 * The arrow slides on hover; min height 48px for touch.
 */
export function Button({ to, href, variant = 'primary', external, className = '', children, ...rest }) {
  const Icon = href ? ArrowUpRight : ArrowRight
  const classes = `group inline-flex min-h-12 items-center gap-3 rounded-full px-6 font-medium transition-colors duration-300 ${VARIANTS[variant]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      <Icon
        size={18}
        aria-hidden="true"
        className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </>
  )
  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  if (href)
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    )
  return <button type="button" className={classes} {...rest}>{content}</button>
}

const underline =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out hover:bg-[length:0%_1px] hover:bg-[position:100%_100%] motion-reduce:transition-none'

/** Text link with an underline that wipes away on hover. */
export function TextLink({ to, href, external, className = '', children, ...rest }) {
  const classes = `inline-flex min-h-11 items-center gap-1.5 font-medium ${className}`
  const label = <span className={underline}>{children}</span>
  if (to) return <Link to={to} className={classes} {...rest}>{label}</Link>
  return (
    <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {label}
      {external && <ArrowUpRight size={16} aria-hidden="true" />}
    </a>
  )
}
