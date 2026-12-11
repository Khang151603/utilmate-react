
import { useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=5'
const PRODUCT_URL = 'https://dummyjson.com/product'

type Product = {
  id: number
  title: string
  brand: string
  stock: number
  price: number
}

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
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse bg-white text-left">
          <thead className="bg-gray-50 text-sm font-semibold uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Brand</th>
              <th className="px-6 py-3">Stock</th>
              <th className="px-6 py-3">Price</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-t border-gray-200">
                <td className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() => handleProductClick(product.id)}
                    className="cursor-pointer text-left font-semibold text-blue-600 hover:underline"
                  >
                    {product.title}
                  </button>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {product.brand || 'N/A'}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {product.stock}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {product.price}
                </td>
              </tr>
            ))}

            {products.length > 0 && filteredProducts.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-gray-600">
                  No products match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <section className="mt-7" aria-labelledby="product-detail-heading">
        <h2 id="product-detail-heading" className="mb-4 text-lg font-bold">
          Product detail
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] border-collapse bg-white text-left">
            <thead className="bg-gray-50 text-sm font-semibold uppercase text-gray-600">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Brand</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t border-gray-200">
                <td className="px-6 py-4 text-blue-600">
                  {productDetail?.id ?? 'N/A'}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {productDetail?.title ?? 'N/A'}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {productDetail?.brand || 'N/A'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </main>
  )
}
