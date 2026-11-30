import { useLenis } from 'lenis/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { EASE } from '../../lib/motion'

/**
 * Full-screen viewer. `index` null = closed.
 * Keyboard: Esc closes, ←/→ navigate. Focus returns to the trigger on close.
 */
export function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null && index !== undefined && items[index]
  return createPortal(
    <AnimatePresence>
      {open && (
        <LightboxDialog items={items} index={index} onClose={onClose} onChange={onChange} />
      )}
    </AnimatePresence>,
    document.body,
  )
}

function LightboxDialog({ items, index, onClose, onChange }) {
  const lenis = useLenis()
  const closeRef = useRef(null)
  const item = items[index]
  const many = items.length > 1

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      previous?.focus?.()
    }
  }, [lenis])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (!many) return
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, items.length, many, onChange, onClose])

  const navButton =
    'grid size-12 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink'

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-white backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-4 md:p-6">
        <span className="label text-white/70">
          {many ? `${index + 1} / ${items.length}` : ''}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className={navButton} aria-label="Close viewer">
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
        <AnimatePresence mode="wait">
          <motion.figure
            key={item.src}
            className="flex max-h-full flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === 'video' ? (
              <video
                src={item.src}
                poster={item.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-auto max-w-full rounded-image"
              />
            ) : (
              <img src={item.src} alt={item.alt} className="max-h-[75vh] w-auto max-w-full object-contain" />
            )}
            <figcaption className="max-w-2xl text-center text-sm text-white/70">{item.alt}</figcaption>
          </motion.figure>
        </AnimatePresence>

        {many && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              className={`${navButton} absolute left-4 top-1/2 hidden -translate-y-1/2 md:grid`}
              onClick={(e) => {
                e.stopPropagation()
                onChange((index - 1 + items.length) % items.length)
              }}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              className={`${navButton} absolute right-4 top-1/2 hidden -translate-y-1/2 md:grid`}
              onClick={(e) => {
                e.stopPropagation()
                onChange((index + 1) % items.length)
              }}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {many && (
        <div className="flex justify-center gap-3 p-4 md:hidden" onClick={(e) => e.stopPropagation()}>
          <button type="button" aria-label="Previous image" className={navButton} onClick={() => onChange((index - 1 + items.length) % items.length)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next image" className={navButton} onClick={() => onChange((index + 1) % items.length)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </motion.div>
  )
}
