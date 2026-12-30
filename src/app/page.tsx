import Link from 'next/link'
import { ArrowUpRight, Gift, Heart, ShieldCheck, Truck } from 'lucide-react'
import { getProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

export default async function Home() {
  const products = await getProducts()
  const categories = [...new Set(products.map(product => product.category).filter(Boolean))]
  const featured = products.slice(0, 4)
  const trending = products.slice(4, 9)
  const lead = products[0]

  return (
    <main className="bakery-home">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="hero-note">Freshly made. Beautifully shared.</p>
          <h1>A little<br />more <em>celebration.</em></h1>
          <p className="hero-description">Beautiful cakes for birthdays, big news, small wins and all the people who make life sweeter.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/cakes">Shop cakes <ArrowUpRight size={17} /></Link>
            <Link className="button-secondary" href="/cakes">Explore the collection</Link>
          </div>
          <p className="hero-footnote">Thoughtfully made and delivered to your door.</p>
        </div>
        <div className="home-hero-visual">
          {lead?.image ? <img src={lead.image} alt={lead.name} width="720" height="840" fetchPriority="high" /> : <div className="hero-image-placeholder" />}
          <div className="hero-image-caption"><span>Made for your best moments</span><span>Instant Cake Ventures</span></div>
        </div>
      </section>

      <section className="service-promises" aria-label="Our service promises">
        <div><Truck size={21}/><span><strong>Easy delivery</strong><small>To your doorstep</small></span></div>
        <div><Heart size={21}/><span><strong>Made with care</strong><small>Every detail matters</small></span></div>
        <div><ShieldCheck size={21}/><span><strong>Secure checkout</strong><small>Simple, safe payment</small></span></div>
        <div><Gift size={21}/><span><strong>Made to celebrate</strong><small>For every occasion</small></span></div>
      </section>

      <section className="collection-section">
        <div className="section-heading">
          <div><h2>Best sellers</h2><p>The cakes people come back for.</p></div>
          <Link href="/cakes" className="text-link">View all cakes <ArrowUpRight size={16} /></Link>
        </div>
        <div className="product-grid">{featured.map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      {trending.length > 0 && <section className="trending-section">
        <div className="section-heading">
          <div><h2>Worth celebrating</h2><p>A few more favourites for your next occasion.</p></div>
          <Link href="/cakes" className="text-link">Explore the menu <ArrowUpRight size={16} /></Link>
        </div>
        <div className="trending-grid">{trending.map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>}

      {categories.length > 0 && <section className="occasion-section">
        <div className="occasion-heading"><h2>What are we<br/><em>celebrating?</em></h2><p>Find a cake for the people and moments that matter.</p></div>
        <div className="occasion-list">{categories.map(category => <Link key={category} href={`/cakes?category=${encodeURIComponent(category)}`}><span>{category}</span><ArrowUpRight size={18}/></Link>)}</div>
      </section>}

      <section className="closing-note"><p>Make the moment a little sweeter.</p><Link href="/cakes">Find your cake <ArrowUpRight size={17}/></Link></section>
    </main>
  )
}
