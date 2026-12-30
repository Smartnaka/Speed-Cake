'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Product } from '@/lib/demo-products'
import { naira } from '@/lib/demo-products'
import { addCartItem } from '@/lib/cart'
import type { CartChoice, CartItem } from '@/lib/cart'
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { supabaseBrowser } from '@/lib/supabase/browser'

type ProductSize = Product['sizes'][number]

export function ProductDetails({ product }: { product: Product }) {
  const router = useRouter()
  const [size,setSize] = useState<ProductSize>(product.sizes[0] || {name:'Standard',price_kobo:product.price_kobo})
  const [selected,setSelected] = useState<Record<string,CartChoice[]>>({})
  const [message,setMessage] = useState('')
  const [qty,setQty] = useState(1)
  const [added,setAdded] = useState(false)
  const [ordering,setOrdering] = useState(false)
  const groups = product.customizations || []
  function choose(id:string,choice:CartChoice,multiple:boolean,checked:boolean) {
    setSelected(old=>{const current=old[id]||[];const next=multiple?(checked?[...current.filter(x=>x.value!==choice.value),choice]:current.filter(x=>x.value!==choice.value)):(checked?[choice]:[]);return {...old,[id]:next}})
  }
  const extras=Object.values(selected).flat().reduce((n,x)=>n+x.fee_kobo,0)
  const total=(size.price_kobo+extras)*qty
  async function add(buy=false) {
    const variantId=size.id||size.name
    const choices=Object.fromEntries(Object.entries(selected).filter(([id,list])=>groups.some(g=>g.id===id)&&list.length>0))
    const labels=Object.entries(choices).sort(([a],[b])=>a.localeCompare(b)).flatMap(([_,list])=>list.map(x=>x.label).sort()).join(',')
    const item:CartItem={key:`${product.id}:${variantId}:${message.trim()}:${labels}`,productId:product.id,variantId,slug:product.slug,name:product.name,image:product.image,size:size.name,unitPrice:size.price_kobo+extras,quantity:qty,message:message.trim(),choices}
    addCartItem(item,buy?{replace:true}:undefined)
    if(!buy){setAdded(true);window.setTimeout(()=>setAdded(false),2600);return}
    setOrdering(true)
    try {const {data:{session}}=await supabaseBrowser().auth.getSession();router.push(session?'/checkout':'/account?next=%2Fcheckout')} catch {router.push('/account?next=%2Fcheckout')} finally {setOrdering(false)}
  }
  return <main className="product-page">
    <Link href="/cakes" className="back-to-cakes"><ArrowLeft size={16}/> Back to cakes</Link>
    <div className="product-layout">
      <div className="product-photo">
        <img src={product.image} alt={product.name} width="900" height="1080" fetchPriority="high"/>
        {product.badge&&<span className="product-photo-badge">{product.badge}</span>}
        {product.lead_days&&<p className="product-lead-note">Please allow {product.lead_days} days’ notice for this cake.</p>}
      </div>
      <section className="product-order-panel">
        <p className="product-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="product-description">{product.description}</p>
        <p className="product-price">{naira(size.price_kobo+extras)} <span>per cake</span></p>
        <div className="product-option-group">
          <h2>Choose a size</h2>
          <div className="product-size-options">{product.sizes.map(s=><button type="button" key={s.id||s.name} aria-pressed={size.name===s.name} onClick={()=>setSize(s)}><span>{s.name}</span><b>{naira(s.price_kobo)}</b></button>)}</div>
        </div>
        {groups.map(group=><fieldset className="product-option-group" key={group.id}><legend>{group.name}{group.required?' (required)':''}</legend><div className="product-choice-list">{group.options.map(option=>{const checked=(selected[group.id]||[]).some(x=>x.value===option.value);return <label key={option.value}><input type={group.multiple?'checkbox':'radio'} name={group.id} checked={checked} onChange={e=>choose(group.id,{label:group.name,value:option.value,fee_kobo:option.fee_kobo||0},!!group.multiple,e.target.checked)}/><span>{option.value}</span>{option.fee_kobo? <b>+{naira(option.fee_kobo)}</b>:null}</label>})}</div></fieldset>)}
        <label className="product-message">Message on the cake <span>Optional</span><input value={message} maxLength={80} onChange={e=>setMessage(e.target.value)} placeholder="e.g. Happy birthday, Ada"/></label>
        <div className="product-quantity"><span>Quantity</span><div><button type="button" aria-label="Decrease quantity" disabled={qty<=1} onClick={()=>setQty(v=>Math.max(1,v-1))}><Minus size={16}/></button><b>{qty}</b><button type="button" aria-label="Increase quantity" disabled={qty>=30} onClick={()=>setQty(v=>Math.min(30,v+1))}><Plus size={16}/></button></div></div>
        <div className="product-total"><span>Total</span><strong>{naira(total)}</strong></div>
        <button className="product-add-button" type="button" onClick={()=>void add()}><ShoppingBag size={18}/>{added?'Added to bag':'Add to bag'}</button>
        <button className="product-buy-button" type="button" disabled={ordering} onClick={()=>void add(true)}>{ordering?'Taking you to checkout…':'Buy now'}</button>
        {added&&<p className="product-added" role="status">Added to your bag. You can keep browsing or go to your bag.</p>}
      </section>
    </div>
  </main>
}
