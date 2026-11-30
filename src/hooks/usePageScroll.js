import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useScrollTo } from './useScrollTo'

/**
 * Call once per page: scrolls to the URL hash (e.g. /#work) or to the top
 * whenever the location changes. React Router does not do this itself.
 */
export function usePageScroll() {
  const location = useLocation()
  const scrollTo = useScrollTo()

  useEffect(() => {
    const { hash } = location
    if (!hash) {
      scrollTo(null, { immediate: true })
      return
    }
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) scrollTo(el)
    })
    return () => cancelAnimationFrame(frame)
    // Run on every navigation, including repeated clicks on the same hash.
  }, [location.key]) // eslint-disable-line react-hooks/exhaustive-deps
}
