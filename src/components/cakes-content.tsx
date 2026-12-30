'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import type { Product } from '@/lib/demo-products'

export default function CakesContent() {
  const params = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loaded, setLoaded] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(d => {
      if (Array.isArray(d.products)) setProducts(d.products)
    }).catch(() => {}).finally(() => setLoaded(true))
  }, [])

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category).filter(Boolean))], [products])
  const list = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())
  ).sort((a,b) => sort === 'low' ? a.price_kobo-b.price_kobo : sort === 'high' ? b.price_kobo-a.price_kobo : 0), [products,category,query,sort])

  return <main className="catalogue-page">
    <header className="catalogue-heading">
      <h1>The cake collection.</h1>
      <p>Choose something worth gathering around. Each cake is prepared to order and can be made your own.</p>
    </header>
    <section className="catalogue-controls" aria-label="Find a cake">
      <div className="catalogue-search"><Search size={18}/><input aria-label="Search cakes" placeholder="Search cakes" value={query} onChange={e=>setQuery(e.target.value)}/></div>
      <label className="catalogue-sort">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
    </section>
    <nav className="catalogue-categories" aria-label="Cake categories">
      {categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}
    </nav>
    <div className="catalogue-count">{loaded ? `${list.length} ${list.length===1?'cake':'cakes'}` : 'Loading the collection'}</div>
    {!loaded ? <div className="catalogue-loading" role="status">Loading cakes…</div> : list.length ? <div className="catalogue-grid">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div> :
      <div className="catalogue-empty"><h2>No cakes found</h2><p>Try another name or choose a different category.</p><button type="button" onClick={()=>{setQuery('');setCategory('All')}}>Clear search</button></div>}
  </main>
}
