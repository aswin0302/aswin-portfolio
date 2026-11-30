import { motion } from 'motion/react'
import { useState } from 'react'
import { Container, Section } from '../components/layout/Section'
import { Placeholder, ProjectImage } from '../components/ui/ProjectImage'
import { EASE } from '../lib/motion'

/** Filterable masonry gallery for the visual design collection. */
export function VisualGallery({ project, onOpen }) {
  const [filter, setFilter] = useState('all')
  const filters = project.galleryFilters ?? []
  const items = project.media.gallery ?? []

  const visible = filter === 'all' ? items : items.filter((m) => m.category === filter)
  const inScope = filter === 'all' ? filters : filters.filter((f) => f.id === filter)
  const missing = inScope.filter((f) => !items.some((m) => m.category === f.id))

  const options = [{ id: 'all', label: 'All' }, ...filters]

  return (
    <Section tone="paper" className="pb-[clamp(6rem,12vw,12rem)]">
      <Container>
        <div role="group" aria-label="Filter the collection" className="flex flex-wrap gap-2 border-b border-rule pb-6">
          {options.map((opt) => {
            const selected = filter === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(opt.id)}
                className={`min-h-11 rounded-full border px-5 text-sm font-medium transition-colors duration-300 ${
                  selected ? 'border-ink bg-ink text-white' : 'border-rule hover:border-ink'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>

        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-10 columns-1 gap-4 sm:columns-2 md:gap-6 lg:columns-3"
        >
          {visible.map((media) => (
            <div key={media.src} className="mb-4 break-inside-avoid overflow-hidden rounded-image md:mb-6">
              <ProjectImage media={media} onOpen={() => onOpen(media)} />
            </div>
          ))}
          {missing.flatMap((f) =>
            [0, 1].map((n) => (
              <div key={`${f.id}-${n}`} className="mb-4 break-inside-avoid md:mb-6">
                <Placeholder kind={f.kind} label={f.label} />
              </div>
            )),
          )}
        </motion.div>
      </Container>
    </Section>
  )
}
