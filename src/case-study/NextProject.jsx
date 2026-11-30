import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container, Section } from '../components/layout/Section'
import { Reveal } from '../components/motion/Reveal'
import { ProjectImage } from '../components/ui/ProjectImage'
import { getCover } from '../data/projects'

export function NextProject({ project }) {
  const cover = getCover(project)
  const href = `/work/${project.slug}`

  return (
    <Section tone="navy" data-cursor="Next" className="group overflow-hidden py-24 md:py-32">
      <Link to={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10" />
      <Container className="grid-editorial items-center gap-y-12">
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
          <p className="label flex items-center gap-3 text-muted">
            Next project <span className="text-accent">{project.number}</span>
          </p>
          <h2 className="mt-6 text-h1">
            <Link to={href} className="relative z-20">
              {project.title}
            </Link>
          </h2>
          <span aria-hidden="true" className="mt-8 inline-flex items-center gap-2 font-medium">
            View project
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </Reveal>
        <Reveal delay={0.15} className="col-span-4 md:col-span-8 lg:col-span-7">
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
            <ProjectImage media={cover} kind="desktop" label={`${project.shortTitle} / Cover`} />
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
