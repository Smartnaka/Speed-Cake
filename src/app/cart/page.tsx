'use client'

import Link from 'next/link'
import { useEffect,useState } from 'react'
import { useRouter } from 'next/navigation'
import { Minus,Plus,Trash2,ShoppingBag,ArrowRight } from 'lucide-react'
import { CartItem,readCart,writeCart } from '@/lib/cart'
import { naira } from '@/lib/demo-products'
import { supabaseBrowser } from '@/lib/supabase/browser'

export default function Cart(){
 const [items,setItems]=useState<CartItem[]>([])
 const [checkingOut,setCheckingOut]=useState(false)
 const router=useRouter()
 useEffect(()=>setItems(readCart()),[])
 function save(next:CartItem[]){setItems(next);writeCart(next)}
 const subtotal=items.reduce((sum,item)=>sum+item.unitPrice*item.quantity,0)
 async function checkout(){if(!items.length)return;setCheckingOut(true);try{const {data:{session}}=await supabaseBrowser().auth.getSession();router.push(session?'/checkout':'/account?next=%2Fcheckout')}catch{router.push('/account?next=%2Fcheckout')}finally{setCheckingOut(false)}}
 return <main className="cart-page">
  <header className="cart-heading"><h1>Your bag.</h1><p>Review your cakes before you place the order.</p></header>
  {!items.length?<section className="cart-empty"><ShoppingBag size={30}/><h2>Nothing in your bag yet.</h2><p>There’s a cake for the moment. Have a look through the collection.</p><Link href="/cakes">Browse cakes <ArrowRight size={16}/></Link></section>:
  <div className="cart-layout">
   <section className="cart-items" aria-label="Items in your bag">
    {items.map(item=><article className="cart-line" key={item.key}>
     <Link href={`/cakes/${item.slug}`} className="cart-line-image"><img src={item.image} alt={item.name} width="180" height="210"/></Link>
     <div className="cart-line-copy"><div className="cart-line-top"><div><h2><Link href={`/cakes/${item.slug}`}>{item.name}</Link></h2><p>Size: {item.size}</p></div><strong>{naira(item.unitPrice*item.quantity)}</strong></div>
      {item.message&&<p className="cart-line-note">Cake message: “{item.message}”</p>}
      {Object.values(item.choices||{}).flat().map(choice=><p className="cart-line-note" key={choice.value}>{choice.label}: {choice.value}{choice.fee_kobo? ` (+${naira(choice.fee_kobo)})`:''}</p>)}
      <div className="cart-line-actions"><div className="cart-stepper"><button type="button" aria-label="Decrease quantity" disabled={item.quantity<=1} onClick={()=>save(items.map(x=>x.key===item.key?{...x,quantity:Math.max(1,x.quantity-1)}:x))}><Minus size={15}/></button><span>{item.quantity}</span><button type="button" aria-label="Increase quantity" disabled={item.quantity>=30} onClick={()=>save(items.map(x=>x.key===item.key?{...x,quantity:Math.min(30,x.quantity+1)}:x))}><Plus size={15}/></button></div><button className="cart-remove" type="button" onClick={()=>save(items.filter(x=>x.key!==item.key))}><Trash2 size={15}/> Remove</button></div>
     </div>
    </article>)}
   </section>
   <aside className="cart-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>{naira(subtotal)}</strong></div><div><span>Delivery</span><span>Calculated at checkout</span></div><div className="cart-summary-total"><span>Total</span><strong>{naira(subtotal)}</strong></div><button type="button" onClick={()=>void checkout()} disabled={checkingOut}>{checkingOut?'Preparing checkout…':'Continue to checkout'} <ArrowRight size={17}/></button><Link href="/cakes">Continue shopping</Link></aside>
  </div>}
 </main>
}
