import { ArrowRight } from 'lucide-react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Container, Section } from '../../components/layout/Section'
import { ClipReveal } from '../../components/motion/ClipReveal'
import { Parallax } from '../../components/motion/Parallax'
import { Reveal } from '../../components/motion/Reveal'
import { FrameLabel, Tag } from '../../components/ui/Annotations'
import { Placeholder, ProjectImage } from '../../components/ui/ProjectImage'
import { useParallaxScale } from '../../hooks/useParallaxScale'

const hoverZoom =
  'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none'

/* ---------- Shared text blocks ---------- */

function SpreadTitle({ project, className = '' }) {
  return (
    <Reveal className={className}>
      <div className="flex items-center gap-4">
        <span className="font-display text-h3 font-semibold text-accent">{project.number}</span>
        <span className="h-px w-10 bg-rule" aria-hidden="true" />
        <FrameLabel>{project.tag}</FrameLabel>
      </div>
      <h3 id={`${project.slug}-title`} className="mt-5 text-h2">
        <Link to={`/work/${project.slug}`} className="relative z-20">
          {project.title}
        </Link>
      </h3>
    </Reveal>
  )
}

function SpreadDetails({ project, className = '' }) {
  const cta = project.caseType === 'gallery' ? 'View collection' : 'View case study'
  return (
    <Reveal delay={0.1} className={className}>
      <ul className="flex flex-wrap gap-2" aria-label="Categories">
        {project.categories.map((c) => (
          <li key={c}>
            <Tag>{c}</Tag>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-muted">{project.overview}</p>
      <span aria-hidden="true" className="mt-7 inline-flex items-center gap-2 font-medium">
        {cta}
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
        />
      </span>
    </Reveal>
  )
}

/* ---------- Layout variants ---------- */

/** 01 — Featured: dashboard on a stage bleeding right, phone overlapping. */
function FeatureSpread({ project }) {
  const desktop = project.media.desktop?.[0]
  const mobile = project.media.mobile?.[0]
  return (
    <div className="grid-editorial items-center gap-y-12">
      <div className="order-2 col-span-4 md:col-span-8 lg:order-1 lg:col-span-4">
        <SpreadTitle project={project} />
        <SpreadDetails project={project} className="mt-6" />
      </div>

      <div className="relative order-1 col-span-4 pb-[14%] md:col-span-8 lg:order-2 lg:col-span-8 lg:-mr-16 xl:-mr-24">
        <Parallax distance={30}>
          <ClipReveal from="right" className="relative overflow-hidden rounded-panel bg-surface lg:rounded-r-none">
            <FrameLabel className="absolute left-[6%] top-4 z-[1]">{project.shortTitle} / Dashboard</FrameLabel>
            <div className={`px-[5%] pb-[5%] pt-[9%] ${hoverZoom}`}>
              <ProjectImage media={desktop} kind="desktop" label={`${project.shortTitle} / Desktop`} />
            </div>
          </ClipReveal>
        </Parallax>
        {mobile && (
          <Parallax distance={110} className="absolute bottom-0 left-[3%] w-[23%] md:left-[-2%] md:w-[19%]">
            <Reveal delay={0.35} y={60}>
              <ProjectImage media={mobile} kind="mobile" label={`${project.shortTitle} / Mobile`} />
            </Reveal>
          </Parallax>
        )}
      </div>
    </div>
  )
}

/** 02 — Browser: wide screenshot in a browser frame, image drifting inside. */
function BrowserSpread({ project }) {
  const desktop = project.media.desktop?.[0]
  const mobiles = project.media.mobile ?? []
  return (
    <div className="grid-editorial gap-y-10">
      <SpreadTitle project={project} className="col-span-4 md:col-span-8 lg:col-span-6" />
      <SpreadDetails project={project} className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end" />

      <ClipReveal from="left" className="col-span-4 mt-4 md:col-span-8 lg:col-span-11 lg:col-start-2">
        <div className={hoverZoom}>
          <ProjectImage media={desktop} kind="desktop" label={`${project.shortTitle} / Desktop`} innerParallax />
        </div>
      </ClipReveal>

      {mobiles.length > 0 && (
        <div className="col-span-4 grid grid-cols-3 gap-4 md:col-span-8 md:gap-6 lg:col-span-6 lg:col-start-6">
          {mobiles.slice(0, 3).map((m, i) => (
            <Parallax key={m.src} distance={40 + i * 30}>
              <ProjectImage media={m} kind="mobile" />
            </Parallax>
          ))}
        </div>
      )}
    </div>
  )
}

/** 03 — Trio: one desktop screen with two staggered mobile screens. */
function TrioSpread({ project }) {
  const desktop = project.media.desktop?.[0]
  const [m1, m2] = project.media.mobile ?? []
  const name = project.shortTitle
  return (
    <div className="grid-editorial items-center gap-y-12">
      <div className="relative col-span-4 pb-[16%] pr-[16%] md:col-span-8 lg:col-span-7">
        <ClipReveal className={hoverZoom}>
          <ProjectImage media={desktop} kind="desktop" label={`${name} / Desktop`} />
        </ClipReveal>
        <Parallax distance={90} className="absolute right-0 top-[10%] w-[24%]">
          <Reveal delay={0.2} y={50}>
            <ProjectImage media={m1} kind="mobile" label={`${name} / Mobile`} />
          </Reveal>
        </Parallax>
        <Parallax distance={150} className="absolute bottom-0 right-[20%] w-[20%]">
          <Reveal delay={0.35} y={50}>
            <ProjectImage media={m2} kind="mobile" label={`${name} / Mobile`} />
          </Reveal>
        </Parallax>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
        <SpreadTitle project={project} />
        <SpreadDetails project={project} className="mt-6" />
      </div>
    </div>
  )
}

/* Placeholder rhythm for the collage until real pieces are added. */
const COLLAGE_PATTERN = [
  ['posters', 'logos', 'presentations', 'posters', 'marketing', 'logos'],
  ['presentations', 'marketing', 'posters', 'videos', 'logos', 'posters'],
  ['logos', 'posters', 'videos', 'marketing', 'posters', 'presentations'],
]

function CollageRow({ tiles, direction, filters }) {
  const ref = useRef(null)
  const scale = useParallaxScale()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [direction * -140 * scale, direction * 140 * scale])
  const tileHeight = 'h-36 md:h-52 lg:h-64'

  return (
    <div ref={ref}>
      <motion.ul className="flex w-max gap-3 md:gap-5" style={{ x }}>
        {tiles.map((tile, i) => {
          if (tile.src) {
            return (
              <li key={`${tile.src}-${i}`} className={`${tileHeight} shrink-0 overflow-hidden rounded-image`}>
                {tile.type === 'video' ? (
                  <video src={tile.src} poster={tile.poster} muted loop playsInline autoPlay={scale > 0} aria-label={tile.alt} className="h-full w-auto" />
                ) : (
                  <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" className="h-full w-auto object-cover" />
                )}
              </li>
            )
          }
          const filter = filters.find((f) => f.id === tile)
          return (
            <li key={`${tile}-${i}`} className="shrink-0">
              <Placeholder kind={filter?.kind} label={filter?.label} className={tileHeight} />
            </li>
          )
        })}
      </motion.ul>
    </div>
  )
}

/** 04 — Collage: three rows of work drifting in opposite directions. */
function CollageSpread({ project }) {
  const items = project.media.gallery ?? []
  const filters = project.galleryFilters ?? []
  const rows = items.length
    ? [0, 1, 2].map((r) => items.filter((_, i) => i % 3 === r)).filter((row) => row.length)
    : COLLAGE_PATTERN

  return (
    <div>
      <div className="grid-editorial gap-y-10">
        <SpreadTitle project={project} className="col-span-4 md:col-span-8 lg:col-span-6" />
        <SpreadDetails project={project} className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end" />
      </div>
      <div className="mt-16 space-y-3 md:mt-20 md:space-y-5">
        {rows.map((tiles, r) => (
          <div key={r} className={r % 2 ? 'pl-[18%]' : '-ml-[6%]'}>
            <CollageRow tiles={tiles} direction={r % 2 ? 1 : -1} filters={filters} />
          </div>
        ))}
      </div>
    </div>
  )
}

const LAYOUTS = {
  feature: FeatureSpread,
  browser: BrowserSpread,
  trio: TrioSpread,
  collage: CollageSpread,
}

export function ProjectSpread({ project, index, tone, onActive }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' })
  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  const Layout = LAYOUTS[project.spread] ?? FeatureSpread

  return (
    <Section
      as="article"
      tone={tone}
      aria-labelledby={`${project.slug}-title`}
      data-cursor={project.caseType === 'gallery' ? 'Open' : 'View'}
      className="group overflow-hidden py-20 md:py-28 lg:py-36"
    >
      {/* Whole-spread click target for pointer users; the title link is the
          single keyboard / screen-reader stop. */}
      <Link
        to={`/work/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 z-10"
      />
      <div ref={ref}>
        <Container>
          <Layout project={project} />
        </Container>
      </div>
    </Section>
  )
}
