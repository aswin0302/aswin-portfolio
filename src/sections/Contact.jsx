import { ArrowUpRight } from 'lucide-react'
import { Container, Section, SectionLabel } from '../components/layout/Section'
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { MaskLines } from '../components/motion/SplitText'
import { contact, site } from '../data/site'

export function Contact() {
  const links = [
    ...(site.links.email ? [{ label: 'Email', value: site.links.email, href: `mailto:${site.links.email}` }] : []),
    { label: 'LinkedIn', value: 'linkedin.com/in/aswin03', href: site.links.linkedin },
    { label: 'Behance', value: 'behance.net/aswind9', href: site.links.behance },
  ]

  return (
    <Section id="contact" tone="blue" className="section-pad">
      <Container>
        <SectionLabel index="07">Contact</SectionLabel>

        <div className="mt-12 grid-editorial gap-y-12 md:mt-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <MaskLines
              as="h2"
              lines={contact.heading}
              className="text-[clamp(2.75rem,1rem+5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-lead text-muted">{contact.intro}</p>
            </Reveal>
          </div>

          <Stagger as="ul" className="col-span-4 self-end border-b border-rule md:col-span-8 lg:col-span-4 lg:col-start-9">
            {links.map((link) => {
              const external = link.href.startsWith('http')
              return (
                <StaggerItem as="li" key={link.label} className="border-t border-rule">
                  <a
                    href={link.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex min-h-16 items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="label block text-muted">{link.label}</span>
                      <span className="mt-1 block text-lg font-medium">{link.value}</span>
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-rule transition-colors duration-300 group-hover:bg-white group-hover:text-blue-strong">
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </Container>
    </Section>
  )
}
