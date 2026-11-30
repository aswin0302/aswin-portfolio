import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { Container, Section } from '../components/layout/Section'
import { ClipReveal } from '../components/motion/ClipReveal'
import { Reveal } from '../components/motion/Reveal'
import { MaskWords } from '../components/motion/SplitText'
import { Tag } from '../components/ui/Annotations'
import { ProjectImage } from '../components/ui/ProjectImage'
import { getCover } from '../data/projects'
import { EASE } from '../lib/motion'

export function CaseHero({ project }) {
  const isGallery = project.caseType === 'gallery'
  const cover = getCover(project)

  return (
    <Section tone="paper" className="overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <Container>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: EASE }}>
          <Link
            to="/#work"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
            All work
          </Link>
          <p className="label mt-8 flex items-center gap-3">
            <span className="text-accent">{project.number}</span>
            <span className="h-px w-8 bg-rule" aria-hidden="true" />
            <span className="text-muted">{isGallery ? 'Collection' : 'Case study'}</span>
          </p>
        </motion.div>

        <MaskWords
          as="h1"
          text={project.title}
          className="mt-6 max-w-5xl text-[clamp(2.6rem,1rem+5vw,6rem)] font-bold leading-none tracking-[-0.045em]"
        />

        <div className="mt-12 grid-editorial gap-y-10 border-t border-rule pt-10 md:mt-16">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-6">
            <p className="font-display text-lead">{project.overview}</p>
          </Reveal>

          <Reveal delay={0.1} className="col-span-4 md:col-span-3 lg:col-span-2 lg:col-start-8">
            <h2 className="label text-muted">Category</h2>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {project.categories.map((c) => (
                <li key={c}>
                  <Tag>{c}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="col-span-4 md:col-span-5 lg:col-span-3 lg:col-start-10">
            <h2 className="label text-muted">My contributions</h2>
            <ul className="mt-4 space-y-2">
              {project.contributions.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-[0.55em] size-1.5 shrink-0 bg-blue" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>

      {!isGallery && (
        <Container className="mt-16 md:mt-24">
          <ClipReveal className="overflow-hidden rounded-panel border border-rule bg-white">
            <div className="p-[4%]">
              <ProjectImage media={cover} kind="desktop" label={`${project.shortTitle} / Cover`} priority />
            </div>
          </ClipReveal>
        </Container>
      )}
    </Section>
  )
}
