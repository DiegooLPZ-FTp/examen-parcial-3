import type { Product } from '../types'

const priceFormat = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col border border-black bg-white">
      <div className="grid aspect-[4/3] w-full place-items-center border-b border-black bg-gray-100">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-sm">Sin imagen</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2">
        <h2 className="break-words text-lg font-bold">{product.name}</h2>
        <p className="break-words text-sm">{product.description}</p>
        <dl className="mt-auto grid grid-cols-2 gap-2 border-t border-black pt-2 text-sm">
          <div>
            <dt>Precio</dt>
            <dd className="font-bold">{priceFormat.format(product.price)}</dd>
          </div>
          <div>
            <dt>Existencias</dt>
            <dd className="font-bold">{product.stock}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
