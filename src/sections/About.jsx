import { Container, Section, SectionLabel } from '../components/layout/Section'
import { Reveal } from '../components/motion/Reveal'
import { ScrollFillText } from '../components/motion/ScrollFillText'
import { FrameLabel } from '../components/ui/Annotations'
import { about, site } from '../data/site'

export function About() {
  return (
    <Section id="about" tone="paper" className="section-pad border-t border-rule">
      <Container>
        <SectionLabel index="01">About</SectionLabel>

        <div className="mt-12 grid-editorial gap-y-14 md:mt-16">
          <ScrollFillText
            text={about.statement}
            className="col-span-4 font-display text-lead md:col-span-8 lg:col-span-8"
          />

          {/* "Inspect" panel — the annotation motif applied to a profile */}
          <Reveal className="col-span-4 md:col-span-5 lg:col-span-3 lg:col-start-10 lg:self-end">
            <aside aria-label="Profile summary" className="rounded-panel border border-rule bg-surface">
              <div className="flex items-center justify-between border-b border-rule px-5 py-3">
                <span className="label text-muted">Inspect</span>
                <FrameLabel>{site.name}</FrameLabel>
              </div>
              <dl className="divide-y divide-rule">
                {about.spec.map((row) => (
                  <div key={row.label} className="px-5 py-4">
                    <dt className="label text-[11px] text-muted">{row.label}</dt>
                    <dd className="mt-1.5 font-medium">{row.value}</dd>
                    <dd className="text-sm text-muted">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
