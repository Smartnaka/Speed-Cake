'use client'
import {Suspense,useEffect,useState} from 'react'
import Link from 'next/link'
import {useRouter,useSearchParams} from 'next/navigation'
import {Loader2,ShieldCheck,ArrowLeft} from 'lucide-react'
import {supabaseBrowser} from '@/lib/supabase/browser'
import {safeAdminReturnPath} from '@/lib/schemas'

function AdminLoginContent(){
 const router=useRouter(),params=useSearchParams(),next=safeAdminReturnPath(params.get('next'))
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[loading,setLoading]=useState(false),[checking,setChecking]=useState(true)
 useEffect(()=>{let active=true;async function check(){try{const db=supabaseBrowser();const {data:{session}}=await db.auth.getSession();if(session?.access_token){const res=await fetch('/api/admin/session',{headers:{Authorization:`Bearer ${session.access_token}`}});if(res.ok&&active){router.replace(next);return}}}catch{}if(active)setChecking(false)}void check();return()=>{active=false}},[next,router])
 async function login(e:React.FormEvent){e.preventDefault();setError('');setLoading(true);try{const db=supabaseBrowser();const {data,error:authError}=await db.auth.signInWithPassword({email:email.trim(),password});if(authError||!data.session)throw new Error(authError?.message||'Invalid administrator email or password.');const res=await fetch('/api/admin/session',{headers:{Authorization:`Bearer ${data.session.access_token}`}});if(res.status===403){await db.auth.signOut();throw new Error('Access denied. Administrator privileges are required.')}if(!res.ok){await db.auth.signOut();const body=await res.json().catch(()=>({}));throw new Error(body.error||'Could not verify administrator access.')}router.replace(next)}catch(err){setError(err instanceof Error?err.message:'Sign in failed. Please try again.')}finally{setLoading(false)}}
 if(checking)return <main className="admin-login-page"><p><Loader2 className="animate-spin" size={18}/> Checking administrator access…</p></main>
 return <main className="admin-login-page">
  <Link href="/" className="admin-login-back"><ArrowLeft size={16}/> Back to storefront</Link>
  <section className="admin-login-card">
   <div className="admin-login-mark">ic.</div>
   <h1>Store operations</h1>
   <p>Sign in with your authorised administrator account to manage orders and the cake catalogue.</p>
   {error&&<div className="admin-login-error" role="alert">{error}</div>}
   <form onSubmit={login}>
    <label htmlFor="admin-email">Email address</label><input id="admin-email" type="email" inputMode="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
    <label htmlFor="admin-password">Password</label><input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/>
    <button type="submit" disabled={loading}>{loading?<><Loader2 size={17} className="animate-spin"/> Checking access…</>:<><ShieldCheck size={17}/> Sign in</>}</button>
   </form>
  </section>
 </main>
}
export default function AdminLoginPage(){return <Suspense fallback={<main className="admin-login-page">Loading sign in…</main>}><AdminLoginContent/></Suspense>}
