
import { useEffect, useState } from 'react'
import ProductDetail from './components/product-detail'
import ProductTable from './components/product-table'
import type { Product } from './components/types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=5'
const PRODUCT_URL = 'https://dummyjson.com/product'

export default function ElectronicStore() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [productDetail, setProductDetail] = useState<Product | null>(null)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)

  // fetch product list
  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)

        if (!response.ok) {
          throw new Error()
        }

        const data = await response.json()
        setProducts(data.products)
      } catch (error) {
        console.error('Failed to load products.', error)
      }
    }

    getProducts()
  }, [])

  // debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 600)

    return () => clearTimeout(timer)
  }, [search])


  // get product detail
  useEffect(() => {
    if (selectedProductId === null) return
    const controller = new AbortController()

    async function getProductDetail() {
      try {
        const response = await fetch(`${PRODUCT_URL}/${selectedProductId}`, {
          signal: controller.signal,
        })

        if (!response.ok) throw new Error()

        const data: Product = await response.json()

        if (!controller.signal.aborted) {
          setProductDetail(data)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Failed to load product details.', error)
          setSelectedProductId(null)
        }
      }
    }

    getProductDetail()

    return () => controller.abort()
  }, [selectedProductId])

  function handleProductClick(productId: number) {
    if (selectedProductId === productId) return
    setProductDetail(null)
    setSelectedProductId(productId)
  }

  //Filter
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(
      debouncedSearch.trim().toLowerCase()
    )
  )

  return (
    <main className="min-h-screen bg-gray-100 p-4 text-gray-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Demo</h1>
        <label className="flex items-center gap-2">
          <span>Search:</span>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-40 rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-blue-500"
          />
        </label>
      </div>
      <ProductTable
        products={filteredProducts}
        hasProducts={products.length > 0}
        onProductClick={handleProductClick}
      />
      <ProductDetail product={productDetail} />
    </main>
  )
}
