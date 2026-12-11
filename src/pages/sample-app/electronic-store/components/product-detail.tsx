import type { Product } from './types'

type ProductDetailProps = {
  product: Product | null
}

export default function ProductDetail({ product }: ProductDetailProps) {
  return (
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
                {product?.id ?? 'N/A'}
              </td>
              <td className="px-6 py-4 text-gray-600">
                {product?.title ?? 'N/A'}
              </td>
              <td className="px-6 py-4 text-gray-600">
                {product?.brand || 'N/A'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
