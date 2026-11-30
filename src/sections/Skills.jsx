import { Container, Section, SectionIntro } from '../components/layout/Section'
import { Marquee } from '../components/motion/Marquee'
import { Stagger, StaggerItem } from '../components/motion/Reveal'
import { skillGroups, tools } from '../data/profile'

export function Skills() {
  const groups = [...skillGroups, { title: 'Tools', items: tools }]

  return (
    <Section id="skills" tone="paper" className="section-pad overflow-hidden">
      <Container>
        <SectionIntro index="06" label="Skills & Tools" title="The toolkit." />
      </Container>

      {/* Decorative — the same tools are listed below for everyone */}
      <Marquee duration={45} className="mt-16 border-y border-rule py-6 md:mt-24 md:py-8">
        {tools.map((tool) => (
          <span key={tool} className="flex items-center">
            <span className="px-6 font-display text-h1 font-semibold md:px-10">{tool}</span>
            <span className="size-3 border border-blue bg-white" />
          </span>
        ))}
      </Marquee>

      <Container>
        <Stagger className="mt-16 grid-editorial gap-y-12 md:mt-24">
          {groups.map((group) => (
            <StaggerItem key={group.title} className="col-span-4 md:col-span-4 lg:col-span-3">
              <h3 className="label text-accent">{group.title}</h3>
              <ul className="mt-5 border-t border-rule">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-rule py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}
