import { ImageIcon, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { KIND_ASPECT } from '../../data/projects'
import { ParallaxImage } from '../motion/Parallax'

/**
 * Renders one media entry from src/data/projects.js.
 * - missing entry      → tasteful placeholder ("screens coming soon")
 * - frame 'browser'    → browser chrome around a raw screenshot
 * - frame 'phone'      → phone shell around a raw mobile screenshot
 * - frame 'mockup'/'none' → image as-is
 * - type 'video'       → muted looping video
 * Pass `onOpen` to make it open in the lightbox.
 */
export function ProjectImage({
  media,
  kind = 'desktop',
  label,
  className = '',
  priority = false,
  innerParallax = false,
  onOpen,
  imgClassName = '',
}) {
  if (!media) return <Placeholder kind={kind} label={label} className={className} />

  const loading = priority ? 'eager' : 'lazy'
  let content
  if (media.type === 'video') {
    content = <VideoMedia media={media} className={imgClassName} />
  } else if (innerParallax) {
    content = (
      <ParallaxImage
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={loading}
        className={imgClassName}
      />
    )
  } else {
    content = (
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={loading}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={`block h-auto w-full ${imgClassName}`}
      />
    )
  }

  if (media.frame === 'browser') content = <BrowserFrame url={media.url}>{content}</BrowserFrame>
  if (media.frame === 'phone') content = <PhoneFrame>{content}</PhoneFrame>

  if (onOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        data-cursor="Zoom"
        aria-label={`View larger: ${media.alt}`}
        className={`block w-full cursor-zoom-in text-left ${className}`}
      >
        {content}
      </button>
    )
  }
  return <div className={className}>{content}</div>
}

export function BrowserFrame({ url, children }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-rule bg-white shadow-[0_40px_80px_-48px_rgb(7_28_53/0.55)]">
      <div className="flex items-center gap-1.5 border-b border-[#e3e8f0] bg-[#f1f4f9] px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#d3dae5]" />
        <span className="size-2.5 rounded-full bg-[#d3dae5]" />
        <span className="size-2.5 rounded-full bg-[#d3dae5]" />
        {url && (
          <span className="mx-auto hidden truncate rounded-full bg-white px-4 py-0.5 text-[11px] text-slate sm:block">
            {url}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export function PhoneFrame({ children }) {
  return (
    <div className="rounded-[2rem] border-[6px] border-ink bg-ink shadow-[0_40px_80px_-48px_rgb(7_28_53/0.55)]">
      <div className="overflow-hidden rounded-[1.6rem]">{children}</div>
    </div>
  )
}

function VideoMedia({ media, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <div className="relative">
      <video
        src={media.src}
        poster={media.poster}
        width={media.width}
        height={media.height}
        muted
        loop
        playsInline
        autoPlay={!reduced}
        preload="metadata"
        aria-label={media.alt}
        className={`block h-auto w-full ${className}`}
      />
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-xs text-white">
        <Play size={12} aria-hidden="true" /> Video
      </span>
    </div>
  )
}

/** Hatched frame standing in for screens that haven't been added yet. */
export function Placeholder({ kind = 'desktop', label = 'Project screen', className = '', style }) {
  return (
    <div
      role="img"
      aria-label={`${label} — screens coming soon`}
      className={`hatch relative flex shrink-0 items-center justify-center overflow-hidden border border-rule bg-[var(--tone-bg)] ${
        kind === 'mobile' ? 'rounded-[1.6rem]' : 'rounded-image'
      } ${className}`}
      style={{ aspectRatio: KIND_ASPECT[kind] ?? 16 / 10, ...style }}
    >
      <div className="mx-2 flex flex-col items-center gap-1.5 rounded-md bg-[var(--tone-bg)] px-3 py-2 text-center">
        <ImageIcon size={18} className="text-accent" aria-hidden="true" />
        <span className="label text-[10px] text-fg sm:text-[11px]">{label}</span>
        <span className="text-[11px] text-muted sm:text-xs">Coming soon</span>
      </div>
    </div>
  )
}
