'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ShoppingBag, UserRound, Menu, X } from 'lucide-react'
import { supabaseBrowser } from '@/lib/supabase/browser'
import { readCart } from '@/lib/cart'

type ProductSummary = { category: string }
type AuthState = 'loading' | 'guest' | 'signed-in'

export function StoreHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  const [authState, setAuthState] = useState<AuthState>('loading')
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    const refresh = () => setCount(readCart().reduce((n, item) => n + item.quantity, 0))
    refresh()
    window.addEventListener('speedcake-cart', refresh)
    let subscription: { unsubscribe: () => void } | undefined
    try {
      const db = supabaseBrowser()
      db.auth.getSession().then(({ data }) => setAuthState(data.session ? 'signed-in' : 'guest'))
      const auth = db.auth.onAuthStateChange((_event, session) => setAuthState(session ? 'signed-in' : 'guest'))
      subscription = auth.data.subscription
    } catch { setAuthState('guest') }
    fetch('/api/products').then(r => r.json()).then(d => {
      const products = Array.isArray(d.products) ? d.products as ProductSummary[] : []
      setCategories([...new Set(products.map(p => p.category).filter(Boolean))])
    }).catch(() => {})
    return () => {
      window.removeEventListener('speedcake-cart', refresh)
      subscription?.unsubscribe()
    }
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const nav = [{ href: '/', label: 'Home' }, { href: '/cakes', label: 'Cakes' }, { href: '/track', label: 'Track order' }]

  return (
    <header className="store-header">
      <div className="store-header-inner">
        <Link href="/" className="store-wordmark" aria-label="Instant Cake Ventures home">
          <span className="wordmark-mark" aria-hidden="true">ic.</span>
          <span>Instant Cake Ventures</span>
        </Link>
        <nav className="store-nav" aria-label="Main navigation">
          {nav.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}
        </nav>
        <div className="store-actions">
          {authState === 'signed-in' && <Link className="header-account" href="/account" aria-label="Your account"><UserRound size={19} /></Link>}
          {authState === 'guest' && <Link className="header-signin" href="/account">Sign in</Link>}
          <Link className="header-cart" href="/cart" aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={19} /><span>Bag</span>{count > 0 && <b>{count}</b>}
          </Link>
          <button className="header-menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {open && <nav className="mobile-store-nav" aria-label="Mobile navigation">
        {nav.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}
        <Link href="/account">Your account</Link>
        {categories.map(category => <Link key={category} href={`/cakes?category=${encodeURIComponent(category)}`}>{category}</Link>)}
      </nav>}
    </header>
  )
}
