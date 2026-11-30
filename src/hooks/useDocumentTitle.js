import { useEffect } from 'react'

const DEFAULT_TITLE = 'Aswin D. — UI/UX & Visual Designer'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Aswin D.` : DEFAULT_TITLE
  }, [title])
}
