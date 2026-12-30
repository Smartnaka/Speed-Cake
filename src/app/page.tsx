import Link from 'next/link'
import { ArrowUpRight, Gift, Heart, ShieldCheck, Truck } from 'lucide-react'
import { getProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

export default async function Home() {
  const products = await getProducts()
  const categories = [...new Set(products.map(product => product.category).filter(Boolean))]
  const featured = products.slice(0, 4)
  const moreCakes = products.slice(4, 8)
  const hero = products[0]

  return (
    <main className="bakery-home">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="hero-note">A little sweetness goes a long way</p>
          <h1>Make room<br/>for <em>something sweet.</em></h1>
          <p className="hero-description">From quiet celebrations to the big moments, find a cake that makes it feel special.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/cakes">Explore cakes <ArrowUpRight size={17}/></Link>
            <Link className="button-secondary" href="/cakes">See the full menu</Link>
          </div>
          <div className="hero-trust"><span>Freshly prepared</span><span>Made for your moments</span></div>
        </div>
        <div className="home-hero-visual">
          {hero?.image ? <img src={hero.image} alt={hero.name} width="720" height="840" fetchPriority="high"/> : <div className="hero-image-placeholder"/>}
          <div className="hero-image-caption"><span>Something lovely is baking</span><span>Instant Cake Ventures</span></div>
          <div className="hero-stamp" aria-hidden="true">Baked<br/>with care</div>
        </div>
      </section>

      <section className="service-promises" aria-label="Our service promises">
        <div><Truck size={21}/><span><strong>Doorstep delivery</strong><small>Fresh to your door</small></span></div>
        <div><Heart size={21}/><span><strong>Made with care</strong><small>Details worth noticing</small></span></div>
        <div><ShieldCheck size={21}/><span><strong>Secure payment</strong><small>Checkout with confidence</small></span></div>
        <div><Gift size={21}/><span><strong>Ready to celebrate</strong><small>For all your good days</small></span></div>
      </section>

      <section className="collection-section">
        <div className="section-heading"><div><h2>The favourites</h2><p>Good cakes. Very good reasons to come back.</p></div><Link href="/cakes" className="text-link">Shop all cakes <ArrowUpRight size={16}/></Link></div>
        <div className="product-grid">{featured.map(product => <ProductCard key={product.id} product={product}/>)}</div>
      </section>

      {moreCakes.length > 0 && <section className="trending-section">
        <div className="section-heading"><div><h2>Made for the moment</h2><p>Pick something lovely for the next celebration.</p></div><Link href="/cakes" className="text-link">Browse the menu <ArrowUpRight size={16}/></Link></div>
        <div className="trending-grid">{moreCakes.map(product => <ProductCard key={product.id} product={product}/>)}</div>
      </section>}

      {categories.length > 0 && <section className="occasion-section">
        <div className="occasion-heading"><p className="occasion-kicker">Find your kind of cake</p><h2>What are we<br/><em>celebrating?</em></h2><p>There is always a reason to make someone&apos;s day.</p></div>
        <div className="occasion-list">{categories.map(category => <Link key={category} href={`/cakes?category=${encodeURIComponent(category)}`}><span>{category}</span><ArrowUpRight size={18}/></Link>)}</div>
      </section>}

      <section className="closing-note"><p>Good things are better with cake.</p><Link href="/cakes">Choose your cake <ArrowUpRight size={17}/></Link></section>
    </main>
  )
}
