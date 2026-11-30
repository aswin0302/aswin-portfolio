import { AnimatePresence, motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Container, Section, SectionIntro } from '../../components/layout/Section'
import { projects } from '../../data/projects'
import { EASE } from '../../lib/motion'
import { ProjectSpread } from './ProjectSpread'

const pad = (n) => String(n).padStart(2, '0')

/** Floating "01 / 04 — EMS" indicator while the work section is on screen. */
function WorkCounter({ visible, project }) {
  return createPortal(
    <AnimatePresence>
      {visible && project && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-6 left-6 z-30 hidden items-center gap-3 rounded-full border border-white/15 bg-ink/90 px-4 py-2 text-white backdrop-blur lg:flex"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <span className="label overflow-hidden text-blue-light">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={project.number}
                className="inline-block"
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {project.number}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="label text-white/50">/ {pad(projects.length)}</span>
          <span className="text-sm">{project.shortTitle}</span>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function WorkShowcase() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' })

  return (
    <div id="work" ref={ref}>
      <Section tone="navy" className="pb-8 pt-[clamp(6rem,12vw,12rem)]">
        <Container>
          <SectionIntro
            index="03"
            label={`Selected Work (${pad(projects.length)})`}
            title="Selected work"
            description="Product design, websites and visual communication — four projects, from dashboards and mobile apps to brand and marketing work."
          />
        </Container>
      </Section>

      {projects.map((project, i) => (
        <ProjectSpread
          key={project.slug}
          project={project}
          index={i}
          tone={i % 2 === 0 ? 'navy' : 'paper'}
          onActive={setActive}
        />
      ))}

      <WorkCounter visible={inView} project={projects[active]} />
    </div>
  )
}
