import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { Container, Section, SectionLabel } from '../components/layout/Section'
import { Reveal } from '../components/motion/Reveal'
import { MaskWords } from '../components/motion/SplitText'
import { process } from '../data/profile'

export function Process() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.7', 'end 0.6'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Section id="process" tone="paper" className="section-pad border-t border-rule">
      <Container>
        <SectionLabel index="04">Process</SectionLabel>

        <div className="mt-12 grid-editorial gap-y-14 md:mt-16">
          {/* Sticky intro on desktop while the steps scroll past */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <MaskWords text="From user flow to final pixel." className="text-h1" />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-md text-muted">
                  How I approach a project — so the important decisions are made in the right order, from
                  structure to the final screen.
                </p>
              </Reveal>
            </div>
          </div>

          <ol ref={listRef} className="relative col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <span aria-hidden="true" className="absolute bottom-6 left-[5px] top-6 w-px bg-rule" />
            <motion.span
              aria-hidden="true"
              className="absolute bottom-6 left-[5px] top-6 w-px origin-top bg-blue"
              style={{ scaleY: progress }}
            />
            {process.map((step) => (
              <Reveal as="li" key={step.number} className="relative py-8 pl-10 md:py-10 md:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[2.6rem] size-[11px] border border-blue bg-paper md:top-[3.1rem]"
                />
                <span className="label text-accent">{step.number}</span>
                <h3 className="mt-3 text-h3">{step.title}</h3>
                <p className="mt-2 max-w-md text-muted">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
