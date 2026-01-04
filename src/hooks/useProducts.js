import { useEffect, useState } from 'react'
import { fetchProductsPage } from '../api/products.js'

export function useProducts({ page = 1, pageSize = 20 } = {}) {
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [products, setProducts] = useState([])
  const [error, setError] = useState(null)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setError(null)

    const safePageSize = Math.max(1, Math.min(50, Number(pageSize) || 20))
    const safePage = Math.max(1, Number(page) || 1)
    const skip = (safePage - 1) * safePageSize

    fetchProductsPage({ limit: safePageSize, skip })
      .then(({ products: list, total: nextTotal }) => {
        if (cancelled) return
        setProducts(list)
        setTotal(nextTotal)
        setStatus('success')
      })
      .catch((err) => {
        if (cancelled) return
        setError(err)
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [page, pageSize])

  const safePageSize = Math.max(1, Math.min(50, Number(pageSize) || 20))
  const pageCount = Math.max(1, Math.ceil((Number(total) || 0) / safePageSize))

  return { status, products, error, total, pageCount }
}


