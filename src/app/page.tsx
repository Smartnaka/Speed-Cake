import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

export default async function Home() {
  const products = await getProducts()
  const categories = [...new Set(products.map(product => product.category).filter(Boolean))]
  const featured = products.slice(0, 4)
  const lead = products[0]

  return (
    <main>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="hero-note">Good cake. Good reason.</p>
          <h1>A little<br />more <em>celebration.</em></h1>
          <p className="hero-description">Cakes for birthdays, big news, small wins and the people who make an ordinary day worth remembering.</p>
          <Link className="button-primary" href="/cakes">Find your cake <ArrowUpRight size={17} /></Link>
          <p className="hero-footnote">Made to order. Delivered across our available Lagos locations.</p>
        </div>
        <div className="home-hero-visual">
          {lead?.image ? <img src={lead.image} alt={lead.name} width="720" height="840" fetchPriority="high" /> : <div className="hero-image-placeholder" />}
          <div className="hero-image-caption">
            <span>Something worth sharing</span>
            <span>Instant Cakes</span>
          </div>
        </div>
      </section>

      <section className="collection-section">
        <div className="section-heading">
          <div>
            <h2>Choose the centrepiece.</h2>
            <p>Find the cake that fits the moment.</p>
          </div>
          <Link href="/cakes" className="text-link">Browse all cakes <ArrowUpRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {featured.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {categories.length > 0 && <section className="category-section">
        <div className="category-intro">
          <h2>What are we<br /><em>celebrating?</em></h2>
          <p>Start with the occasion. We’ll help you find the cake.</p>
        </div>
        <div className="category-list">
          {categories.map(category => <Link key={category} href={`/cakes?category=${encodeURIComponent(category)}`}><span>{category}</span><ArrowUpRight size={18} /></Link>)}
        </div>
      </section>}

      <section className="closing-note">
        <p>Make room for the good part.</p>
        <Link href="/cakes">Order a cake <ArrowUpRight size={17} /></Link>
      </section>
    </main>
  )
}
