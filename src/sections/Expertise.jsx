import { Container, Section, SectionIntro } from '../components/layout/Section'
import { Stagger, StaggerItem } from '../components/motion/Reveal'
import { expertise } from '../data/profile'

export function Expertise() {
  return (
    <Section id="expertise" tone="paper" className="section-pad pt-0 md:pt-0">
      <Container>
        <SectionIntro
          index="02"
          label="What I do"
          title="Design that works and looks the part."
          description="Four disciplines that feed one another — structure from UX, clarity from visual design, and craft from building it."
        />

        <Stagger as="ul" className="mt-16 border-b border-rule md:mt-24">
          {expertise.map((item) => (
            <StaggerItem
              as="li"
              key={item.number}
              className="group grid-editorial gap-y-4 border-t border-rule py-8 transition-colors duration-300 md:py-10"
            >
              <span className="label col-span-4 text-accent md:col-span-1 md:pt-3">{item.number}</span>
              <h3 className="col-span-4 text-h2 transition-transform duration-500 ease-out group-hover:translate-x-2 motion-reduce:transition-none md:col-span-7 lg:col-span-6">
                {item.title}
              </h3>
              <div className="col-span-4 md:col-span-7 md:col-start-2 lg:col-span-5 lg:col-start-8 lg:pt-2">
                <p className="text-muted">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${item.title} skills`}>
                  {item.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-rule px-3 py-1 text-[13px] transition-colors duration-300 group-hover:border-accent/40"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}
