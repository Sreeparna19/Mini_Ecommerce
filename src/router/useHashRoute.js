import { useEffect, useMemo, useState } from 'react'

function getHashPath() {
  const raw = window.location.hash || '#/products'
  const cleaned = raw.replace(/^#/, '')
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`
}

export function useHashRoute() {
  const [path, setPath] = useState(() => getHashPath())

  useEffect(() => {
    const onChange = () => setPath(getHashPath())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useMemo(
    () => (nextPath) => {
      const p = String(nextPath || '/products')
      window.location.hash = p.startsWith('/') ? p : `/${p}`
    },
    [],
  )

  return { path, navigate }
}


