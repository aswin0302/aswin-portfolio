import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { nav, site } from '../../data/site'
import { useScrollTo } from '../../hooks/useScrollTo'

const YEAR = new Date().getFullYear()

export function Footer() {
  const scrollTo = useScrollTo()

  const elsewhere = [
    { label: 'LinkedIn', href: site.links.linkedin },
    { label: 'Behance', href: site.links.behance },
    ...(site.links.email ? [{ label: 'Email', href: `mailto:${site.links.email}` }] : []),
  ]

  return (
    <footer className="tone-navy overflow-hidden">
      <div className="container-x pt-20 md:pt-28">
        <div className="grid-editorial gap-y-10 border-b border-rule pb-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="font-display text-h3 font-semibold">{site.role}</p>
            <p className="mt-2 max-w-sm text-muted">
              Currently {site.currentRole} at {site.currentCompany}.
            </p>
          </div>

          <nav aria-label="Footer" className="col-span-2 md:col-span-3 lg:col-span-2 lg:col-start-7">
            <p className="label text-muted">Site</p>
            <ul className="mt-4 space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="inline-flex min-h-10 items-center hover:text-blue-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <p className="label text-muted">Elsewhere</p>
            <ul className="mt-4 space-y-1">
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-10 items-center gap-1 hover:text-blue-light"
                  >
                    {item.label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-2 lg:col-span-2 lg:col-start-11 md:justify-self-end">
            <button
              type="button"
              onClick={() => scrollTo(null)}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-rule px-5 text-sm transition-colors hover:bg-white hover:text-ink"
            >
              Back to top
              <ArrowUp size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 py-6 text-sm text-muted">
          <span>© {YEAR} {site.name}</span>
          <span>{site.role}</span>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="translate-y-[16%] select-none whitespace-nowrap px-3 text-center font-display text-[22vw] font-bold leading-[0.8] tracking-[-0.06em] text-white"
      >
        Aswin D<span className="text-blue">.</span>
      </p>
    </footer>
  )
}
