import type { Product } from './types'

type ProductTableProps = {
  products: Product[]
  hasProducts: boolean
  onProductClick: (productId: number) => void
}

export default function ProductTable({
  products,
  hasProducts,
  onProductClick,
}: ProductTableProps) {
  return (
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
          {products.map((product) => (
            <tr key={product.id} className="border-t border-gray-200">
              <td className="px-6 py-4">
                <button
                  type="button"
                  onClick={() => onProductClick(product.id)}
                  className="cursor-pointer text-left font-semibold text-blue-600 hover:underline"
                >
                  {product.title}
                </button>
              </td>
              <td className="px-6 py-4 text-gray-600">
                {product.brand || 'N/A'}
              </td>
              <td className="px-6 py-4 text-gray-600">{product.stock}</td>
              <td className="px-6 py-4 text-gray-600">{product.price}</td>
            </tr>
          ))}

          {hasProducts && products.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-4 text-gray-600">
                No products match your search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
