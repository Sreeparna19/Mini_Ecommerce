import { memo, useCallback, useMemo, useState } from 'react'
import { useProducts } from '../hooks/useProducts.js'
import { useDebouncedValue } from '../hooks/useDebouncedValue.js'
import { FiltersBar } from '../products/FiltersBar.jsx'
import { ProductGrid } from '../products/ProductGrid.jsx'
import { Pagination } from '../products/Pagination.jsx'
import { ProductDetailsModal } from '../products/ProductDetailsModal.jsx'

const ProductPanel = memo(function ProductPanel({ products, status }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('none')
  const [page, setPage] = useState(1)
  const pageSize = 20

  const debouncedSearch = useDebouncedValue(search, 250)

  const categories = useMemo(() => {
    const set = new Set()
    for (const p of products) set.add(p.category)
    return Array.from(set)
      .filter(Boolean)
      .sort((a, b) => String(a).localeCompare(String(b)))
  }, [products])

  const filtered = useMemo(() => {
    const q = String(debouncedSearch || '').trim().toLowerCase()
    let list = products

    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (q) list = list.filter((p) => String(p.title || '').toLowerCase().includes(q))

    if (sort === 'low') list = [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
    if (sort === 'high') list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0))

    return list
  }, [products, debouncedSearch, category, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(pageCount, Math.max(1, page))

  const pageProducts = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, safePage])

  const [selectedProduct, setSelectedProduct] = useState(null)
  const openDetails = useCallback((p) => setSelectedProduct(p), [])
  const closeDetails = useCallback(() => setSelectedProduct(null), [])

  const clearAll = useCallback(() => {
    setSearch('')
    setCategory('all')
    setSort('none')
    setPage(1)
  }, [])

  const onSearchChange = useCallback((v) => {
    setSearch(v)
    setPage(1)
  }, [])
  const onCategoryChange = useCallback((v) => {
    setCategory(v)
    setPage(1)
  }, [])
  const onSortChange = useCallback((v) => {
    setSort(v)
    setPage(1)
  }, [])

  const onPrev = useCallback(() => setPage((p) => Math.max(1, p - 1)), [])
  const onNext = useCallback(() => setPage((p) => Math.min(pageCount, p + 1)), [pageCount])

  return (
    <div className="panel">
      <div className="toolbarRow">
        <div className="countPill">{filtered.length} products</div>
        {status === 'loading' ? <div className="spinner" aria-label="Loading" /> : null}
      </div>

      <FiltersBar
        search={search}
        onSearchChange={onSearchChange}
        category={category}
        onCategoryChange={onCategoryChange}
        categories={categories}
        sort={sort}
        onSortChange={onSortChange}
        onClearAll={clearAll}
      />

      <ProductGrid products={pageProducts} onOpenDetails={openDetails} />

      <Pagination page={safePage} pageCount={pageCount} onPrev={onPrev} onNext={onNext} />

      <ProductDetailsModal product={selectedProduct} isOpen={!!selectedProduct} onClose={closeDetails} />
    </div>
  )
})

export const ProductsPage = memo(function ProductsPage() {
  // Fetch a larger list once, then apply filters + client-side pagination.
  const { status, products, error } = useProducts({ page: 1, pageSize: 100 })

  return (
    <div className="page">
      {status === 'error' ? <div className="statusLine">Failed to load products: {String(error)}</div> : null}
      <ProductPanel products={products} status={status} />
    </div>
  )
})


