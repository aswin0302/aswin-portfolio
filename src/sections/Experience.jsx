import { Container, Section, SectionIntro } from '../components/layout/Section'
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { education, experience } from '../data/profile'

export function Experience() {
  return (
    <Section id="experience" tone="navy" className="section-pad">
      <Container>
        <SectionIntro
          index="05"
          label="Experience"
          title="Where I’ve worked."
          description="From WordPress builds to product UI — each role added a layer to how I design."
        />

        <Stagger as="ol" className="mt-16 border-b border-rule md:mt-24">
          {experience.map((job) => (
            <StaggerItem
              as="li"
              key={job.company}
              className="grid-editorial gap-y-2 border-t border-rule py-8 transition-colors duration-300 hover:bg-white/[0.03] md:py-10"
            >
              <p className="label col-span-4 flex items-center gap-3 text-muted md:col-span-2 lg:col-span-3 lg:pt-2">
                {job.period}
              </p>
              <div className="col-span-4 md:col-span-4 lg:col-span-5">
                <h3 className="text-h3">{job.role}</h3>
                {job.current && (
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-rule px-3 py-1 text-xs">
                    <span className="animate-pulse-dot size-1.5 rounded-full bg-blue-light" aria-hidden="true" />
                    Current role
                  </span>
                )}
              </div>
              <p className="col-span-4 md:col-span-2 lg:col-span-4 lg:pt-1.5">
                {job.company}
                <span className="block text-sm text-muted">{job.location}</span>
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 grid-editorial gap-y-2 md:mt-20">
          <p className="label col-span-4 text-muted md:col-span-2 lg:col-span-3 lg:pt-2">Education · {education.year}</p>
          <p className="col-span-4 text-h3 font-display font-semibold md:col-span-4 lg:col-span-5">{education.degree}</p>
          <p className="col-span-4 text-muted md:col-span-2 lg:col-span-4 lg:pt-1.5">{education.school}</p>
        </Reveal>
      </Container>
    </Section>
  )
}
