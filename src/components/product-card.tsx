import Link from 'next/link'
import type { Product } from '@/lib/demo-products'
import { naira } from '@/lib/demo-products'
import { ArrowUpRight } from 'lucide-react'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/cakes/${product.slug}`} className="product-card-image" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} width="600" height="720" loading="lazy" />
        {product.badge && <span className="product-card-badge">{product.badge}</span>}
      </Link>
      <div className="product-card-copy">
        <p className="product-card-category">{product.category}</p>
        <h3 className="product-card-title"><Link href={`/cakes/${product.slug}`}>{product.name}</Link></h3>
        <div className="product-card-bottom">
          <span className="product-card-price">From {naira(product.price_kobo)}</span>
          <Link className="product-card-order" href={`/cakes/${product.slug}`}>View cake <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </article>
  )
}
