'use client'
import { ReactNode,useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard,ShoppingBag,Package,FolderTree,Settings,LogOut,Menu,X,ExternalLink } from 'lucide-react'
import type { AdminUser } from './admin-guard'

export function AdminShell({adminUser,onLogout,children}:{adminUser:AdminUser;onLogout:()=>Promise<void>;children:ReactNode}) {
 const pathname=usePathname()
 const [mobileOpen,setMobileOpen]=useState(false)
 const [loggingOut,setLoggingOut]=useState(false)
 const items=[{label:'Overview',href:'/admin',icon:LayoutDashboard},{label:'Orders',href:'/admin/orders',icon:ShoppingBag},{label:'Products',href:'/admin/products',icon:Package},{label:'Categories',href:'/admin/categories',icon:FolderTree},{label:'Store settings',href:'/admin/settings',icon:Settings}]
 async function logout(){setLoggingOut(true);try{await onLogout()}finally{setLoggingOut(false)}}
 const navigation=<nav className="admin-navigation" aria-label="Admin navigation">{items.map(item=>{const Icon=item.icon;const active=item.href==='/admin'?pathname==='/admin':pathname.startsWith(item.href);return <Link key={item.href} href={item.href} aria-current={active?'page':undefined} onClick={()=>setMobileOpen(false)}><Icon size={18}/><span>{item.label}</span></Link>})}</nav>
 return <div className="admin-app">
  <aside className="admin-sidebar">
   <Link href="/admin" className="admin-brand"><span className="admin-brand-mark">ic.</span><span>Instant Cake Ventures<small>Store operations</small></span></Link>
   <p className="admin-nav-caption">Workspace</p>
   {navigation}
   <div className="admin-sidebar-bottom"><div className="admin-user"><span>{(adminUser.email||'A').slice(0,1).toUpperCase()}</span><div><b>Administrator</b><small>{adminUser.email}</small></div></div><button type="button" onClick={()=>void logout()} disabled={loggingOut}><LogOut size={17}/>{loggingOut?'Signing out…':'Sign out'}</button><Link href="/" target="_blank"><ExternalLink size={16}/>View storefront</Link></div>
  </aside>
  <div className="admin-main">
   <header className="admin-topbar"><button type="button" className="admin-mobile-toggle" aria-label={mobileOpen?'Close menu':'Open menu'} aria-expanded={mobileOpen} onClick={()=>setMobileOpen(v=>!v)}>{mobileOpen?<X size={20}/>:<Menu size={20}/>}</button><span>Instant Cake Ventures / {items.find(i=>i.href==='/admin'?pathname==='/admin':pathname.startsWith(i.href))?.label||'Operations'}</span><Link href="/" target="_blank">View storefront <ExternalLink size={14}/></Link></header>
   {mobileOpen&&<div className="admin-mobile-panel">{navigation}<button type="button" onClick={()=>void logout()} disabled={loggingOut}><LogOut size={16}/>Sign out</button></div>}
   <main className="admin-content">{children}</main>
  </div>
 </div>
}
