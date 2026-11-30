import { useCallback, useMemo, useState } from 'react'
import { useParams } from 'react-router'
import { CaseBody } from '../case-study/CaseBody'
import { CaseHero } from '../case-study/CaseHero'
import { NextProject } from '../case-study/NextProject'
import { VisualGallery } from '../case-study/VisualGallery'
import { Footer } from '../components/layout/Footer'
import { Lightbox } from '../components/ui/Lightbox'
import { getNextProject, getProject } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageScroll } from '../hooks/usePageScroll'
import NotFound from './NotFound'

/** Every real image of a project, in page order, for the lightbox. */
function collectMedia(project) {
  if (!project) return []
  if (project.caseType === 'gallery') return project.media.gallery ?? []
  const seen = new Set()
  return project.sections
    .flatMap((s) => project.media[s.media] ?? [])
    .filter((m) => !seen.has(m.src) && seen.add(m.src))
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)
  usePageScroll()
  useDocumentTitle(project?.title ?? 'Not found')

  const media = useMemo(() => collectMedia(project), [project])
  const [openIndex, setOpenIndex] = useState(null)
  const open = useCallback((m) => setOpenIndex(media.findIndex((x) => x.src === m.src)), [media])
  const close = useCallback(() => setOpenIndex(null), [])

  if (!project) return <NotFound />

  return (
    <>
      <main id="main">
        <CaseHero project={project} />
        {project.caseType === 'gallery' ? (
          <VisualGallery project={project} onOpen={open} />
        ) : (
          <CaseBody project={project} onOpen={open} />
        )}
        <NextProject project={getNextProject(slug)} />
      </main>
      <Footer />
      <Lightbox items={media} index={openIndex} onClose={close} onChange={setOpenIndex} />
    </>
  )
}
