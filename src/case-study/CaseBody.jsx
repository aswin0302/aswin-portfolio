import { useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Container, Section } from '../components/layout/Section'
import { Reveal } from '../components/motion/Reveal'
import { ProjectImage } from '../components/ui/ProjectImage'
import { useScrollTo } from '../hooks/useScrollTo'

const pad = (n) => String(n).padStart(2, '0')

const GRID = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-2 md:grid-cols-3',
}

function useActiveSection(id, onActive) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-40% 0px -55% 0px' })
  useEffect(() => {
    if (inView) onActive(id)
  }, [inView, id, onActive])
  return ref
}

function ContextBlock({ text, onActive }) {
  const ref = useActiveSection('context', onActive)
  return (
    <section id="context" ref={ref} aria-labelledby="context-heading" className="scroll-mt-28">
      <Reveal>
        <h2 id="context-heading" className="label text-accent">
          Context
        </h2>
        <p className="mt-6 font-display text-lead">{text}</p>
      </Reveal>
    </section>
  )
}

/** One case-study section; renders real images or placeholders from data. */
function CaseSection({ project, section, index, onOpen, onActive }) {
  const ref = useActiveSection(section.id, onActive)
  const items = project.media[section.media] ?? []
  const wanted = section.columns ?? 1
  const cols = items.length ? Math.min(wanted, items.length) : wanted
  const count = items.length || section.placeholders || 1
  const singlePhone = section.kind === 'mobile' && cols === 1

  return (
    <section id={section.id} ref={ref} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28">
      <Reveal className="flex items-baseline gap-4">
        <span className="label text-accent">{pad(index)}</span>
        <h2 id={`${section.id}-heading`} className="text-h2">
          {section.title}
        </h2>
      </Reveal>
      {section.description && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-muted">{section.description}</p>
        </Reveal>
      )}

      <div className={`mt-10 grid gap-4 md:gap-6 ${GRID[cols] ?? GRID[1]}`}>
        {Array.from({ length: count }, (_, i) => {
          const media = items[i]
          const stage = media && media.type !== 'video' ? 'rounded-panel border border-rule bg-white p-4 md:p-8' : ''
          return (
            <Reveal key={media?.src ?? i} delay={i * 0.08} className={stage}>
              <ProjectImage
                media={media}
                kind={section.kind}
                label={`${project.shortTitle} / ${section.title}`}
                onOpen={media ? () => onOpen(media) : undefined}
                className={singlePhone ? 'mx-auto max-w-[320px]' : ''}
              />
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export function CaseBody({ project, onOpen }) {
  const toc = [
    ...(project.context ? [{ id: 'context', title: 'Context' }] : []),
    ...project.sections.map((s) => ({ id: s.id, title: s.title })),
  ]
  const [active, setActive] = useState(toc[0]?.id)
  const scrollTo = useScrollTo()

  return (
    <Section tone="paper" className="pb-[clamp(6rem,12vw,12rem)]">
      <Container className="grid-editorial gap-y-16">
        <nav aria-label="Case study sections" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <p className="label text-muted">On this page</p>
            <ol className="mt-5 space-y-1 border-l border-rule">
              {toc.map((item) => {
                const isActive = item.id === active
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollTo(`#${item.id}`)
                      }}
                      className={`-ml-px flex min-h-9 items-center border-l pl-4 text-sm transition-colors duration-300 ${
                        isActive ? 'border-blue text-fg' : 'border-transparent text-muted hover:text-fg'
                      }`}
                    >
                      {item.title}
                    </a>
                  </li>
                )
              })}
            </ol>
          </div>
        </nav>

        <div className="col-span-4 space-y-24 md:col-span-8 md:space-y-32 lg:col-span-9">
          {project.context && <ContextBlock text={project.context} onActive={setActive} />}
          {project.sections.map((section, i) => (
            <CaseSection
              key={section.id}
              project={project}
              section={section}
              index={i + 1}
              onOpen={onOpen}
              onActive={setActive}
            />
          ))}
        </div>
      </Container>
    </Section>
  )
}
