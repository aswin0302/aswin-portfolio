import { useLenis } from 'lenis/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { nav, site } from '../../data/site'
import { EASE } from '../../lib/motion'

export function Logo({ className = '' }) {
  return (
    <span className={`font-display text-lg font-bold tracking-tight ${className}`}>
      Aswin D<span className="text-blue">.</span>
    </span>
  )
}

/** Fixed navbar: hides on scroll down, returns on scroll up. */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const location = useLocation()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 24)
    setHidden(v > prev && v > 240)
  })

  // Close the menu whenever the route or hash changes.
  const [lastKey, setLastKey] = useState(location.key)
  if (lastKey !== location.key) {
    setLastKey(location.key)
    setOpen(false)
  }

  const close = useCallback(() => setOpen(false), [])
  const fg = open ? 'text-white' : 'text-ink'

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 ${fg} transition-colors duration-300`}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b border-[rgb(7_28_53/0.08)] bg-paper/80 backdrop-blur-md transition-opacity duration-300 ${
            scrolled && !open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav aria-label="Main" className="container-x relative flex h-16 items-center justify-between md:h-20">
          <Link to="/" aria-label={`${site.name} — home`} className="flex min-h-11 items-center">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="relative py-2 text-sm font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/#contact"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-blue-strong"
              >
                Let’s talk
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          </ul>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-current/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={close} />}</AnimatePresence>
    </>
  )
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
}
const itemVariants = {
  hidden: { y: '100%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: 0.7, ease: EASE } },
}

function MobileMenu({ onClose }) {
  const lenis = useLenis()
  const firstLink = useRef(null)

  useEffect(() => {
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lenis, onClose])

  const links = [...nav, { label: 'Contact', href: '/#contact' }]

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="tone-navy fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto px-5 pb-10 pt-28 md:hidden"
      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-1">
        {links.map((item, i) => (
          <li key={item.href} className="overflow-hidden">
            <motion.div variants={itemVariants}>
              <Link
                ref={i === 0 ? firstLink : undefined}
                to={item.href}
                onClick={onClose}
                className="flex items-baseline gap-4 py-1 font-display text-[clamp(2.5rem,11vw,3.5rem)] font-semibold leading-tight tracking-tight"
              >
                <span className="label text-accent">0{i + 1}</span>
                {item.label}
              </Link>
            </motion.div>
          </li>
        ))}
      </motion.ul>

      <motion.div
        className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-6 text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.5 } }}
      >
        <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1">
          LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a href={site.links.behance} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1">
          Behance <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </motion.div>
    </motion.div>
  )
}
