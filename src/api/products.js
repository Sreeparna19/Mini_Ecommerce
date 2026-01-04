import { MOCK_PRODUCTS } from '../data/mockProducts.js'

function normalizeDummyJsonProduct(p) {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    price: p.price,
    category: p.category,
    stock: typeof p.stock === 'number' ? p.stock : 0,
    thumbnail: p.thumbnail || (Array.isArray(p.images) ? p.images[0] : undefined),
    rating: p.rating,
    brand: p.brand,
  }
}

export async function fetchProductsPage({ limit = 20, skip = 0 } = {}) {
  try {
    const url = `https://dummyjson.com/products?limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(
      skip,
    )}`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`)
    const data = await res.json()
    const products = (data?.products ?? []).map(normalizeDummyJsonProduct)
    if (!products.length) throw new Error('No products returned')
    const total = typeof data?.total === 'number' ? data.total : products.length
    return { products, total }
  } catch {
    const total = MOCK_PRODUCTS.length
    const start = Math.max(0, Number(skip) || 0)
    const end = start + (Number(limit) || 0)
    const products = MOCK_PRODUCTS.slice(start, end)
    return { products, total }
  }
}

export async function fetchProducts({ limit = 20 } = {}) {
  const { products } = await fetchProductsPage({ limit, skip: 0 })
  return products
}


