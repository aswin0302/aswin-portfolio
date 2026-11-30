import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Container, Section } from '../components/layout/Section'
import { MaskLines } from '../components/motion/SplitText'
import { FrameLabel, Redline, Selection } from '../components/ui/Annotations'
import { Button, TextLink } from '../components/ui/Button'
import { ProjectImage } from '../components/ui/ProjectImage'
import { getMedia, getProject } from '../data/projects'
import { hero } from '../data/site'
import { useFinePointer } from '../hooks/useMediaQuery'
import { useParallaxScale } from '../hooks/useParallaxScale'
import { DURATION, EASE } from '../lib/motion'

/** One depth layer: scroll parallax + pointer tilt + entrance. */
function HeroLayer({ scrollY, mx, my, depth, distance, delay, className = '', children }) {
  const scale = useParallaxScale()
  const sy = useTransform(scrollY, [0, 900], [0, -distance * scale])
  const x = useTransform(mx, (v) => v * depth * 18)
  const y = useTransform([sy, my], ([s, m]) => s + m * depth * 18)

  return (
    <motion.div className={`absolute ${className}`} style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.hero, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function layerMedia({ project, media }) {
  return { media: getMedia(project, media), name: getProject(project)?.shortTitle ?? project }
}

/** Faint 4/8/12-column layout grid, like a design tool overlay. */
function LayoutGrid() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.1 }}
    >
      <div className="container-x grid-editorial h-full">
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className={`h-full bg-blue/[0.018]${i >= 4 ? 'hidden md:block' : ''} ${i >= 8 ? 'md:hidden lg:block' : ''}`}
          />
        ))}
      </div>
    </motion.div>
  )
}

export function Hero() {
  const { scrollY } = useScroll()
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 20 })
  const smy = useSpring(my, { stiffness: 60, damping: 20 })

  const tilt = fine && !reduced
  const onPointerMove = tilt
    ? (e) => {
        mx.set(e.clientX / window.innerWidth - 0.5)
        my.set(e.clientY / window.innerHeight - 0.5)
      }
    : undefined

  const back = layerMedia(hero.layers.back)
  const mid = layerMedia(hero.layers.mid)
  const front = layerMedia(hero.layers.front)
  const layer = { scrollY, mx: smx, my: smy }

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DURATION.reveal, ease: EASE, delay },
  })

  return (
    <Section id="top" tone="paper" className="overflow-hidden" onPointerMove={onPointerMove}>
      <LayoutGrid />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[15%] top-[30%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(22_119_255/0.09),transparent)]"
      />

      <Container className="relative pb-20 pt-28 md:pb-28 md:pt-36">
        <motion.p className="label flex items-center gap-3 text-muted" {...fadeUp(0)}>
          <span className="size-2 rounded-full bg-blue" aria-hidden="true" />
          {hero.eyebrow}
        </motion.p>

        <MaskLines
          as="h1"
          onMount
          delay={0.15}
          lines={hero.headline}
          accent={hero.accentLines}
          lineClassNames={['', 'lg:pl-[8%]', '', 'lg:pl-[8%]']}
          className="mt-6 font-bold text-[clamp(2.6rem,1rem+5.6vw,6.5rem)] leading-[0.98] tracking-[-0.045em] md:mt-8"
        />

        <div className="mt-12 grid-editorial gap-y-16 md:mt-16">
          <div className="relative z-10 col-span-4 md:col-span-6 lg:col-span-4">
            <Redline className="w-36" delay={0.9} label="24" />
            <motion.p className="mt-6 text-muted" {...fadeUp(0.7)}>
              {hero.intro}
            </motion.p>
            <motion.div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3" {...fadeUp(0.85)}>
              <Button to="/#work">Explore My Work</Button>
              <TextLink to="/#contact">Let’s Connect</TextLink>
            </motion.div>
          </div>

          {/* Layered composition of real project screens */}
          <div className="relative col-span-4 aspect-[1.15] md:col-span-8 md:aspect-[1.3] lg:col-span-8 lg:col-start-5 lg:-mr-8 lg:-mt-10 xl:-mr-16">
            <HeroLayer {...layer} depth={0.5} distance={40} delay={0.55} className="right-0 top-0 hidden w-[68%] md:block">
              <FrameLabel className="mb-2">{back.name} / Home</FrameLabel>
              <ProjectImage media={back.media} kind="desktop" label={back.name} priority />
            </HeroLayer>

            <HeroLayer {...layer} depth={1} distance={100} delay={0.7} className="left-0 top-[4%] w-[96%] md:top-[24%] md:w-[86%]">
              <FrameLabel className="mb-1 md:ml-[7%]">{mid.name} / Dashboard</FrameLabel>
              <ProjectImage media={mid.media} kind="desktop" label={mid.name} priority />
            </HeroLayer>

            <HeroLayer
              {...layer}
              depth={1.6}
              distance={180}
              delay={0.85}
              className="bottom-0 right-[3%] w-[27%] md:-bottom-[6%] md:right-[5%] md:w-[20%]"
            >
              <div className="mb-2 hidden lg:block">
                <FrameLabel>{front.name} / Mobile</FrameLabel>
              </div>
              <div className="relative">
                <ProjectImage media={front.media} kind="mobile" label={front.name} priority />
                <Selection inset="-inset-1.5" />
              </div>
            </HeroLayer>
          </div>
        </div>
      </Container>
    </Section>
  )
}
