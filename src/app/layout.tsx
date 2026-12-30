import type { Metadata } from 'next'
import Link from 'next/link'
import { Lora, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import { StoreHeader } from '@/components/store-header'

const display = Lora({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['400', '500', '600'] })
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body', display: 'swap', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Instant Cakes Delivery | Cakes for the moments that matter', template: '%s | Instant Cakes Delivery' },
  description: 'Order cakes for birthdays, celebrations and everyday milestones from Instant Cakes Delivery.',
  openGraph: { type: 'website', siteName: 'Instant Cakes Delivery', title: 'Instant Cakes Delivery', description: 'Cakes for the moments that matter.' },
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} min-h-screen flex flex-col`}>
        <div className="bg-[#17232b] text-white text-center px-4 py-2 text-xs sm:text-sm">Cakes made for the moments that matter.</div>
        <StoreHeader />
        <div className="flex-1">{children}</div>
        <footer className="bg-[#17232b] text-white mt-0">
          <div className="container py-12 grid gap-10 md:grid-cols-3">
            <div>
              <Link href="/" className="font-semibold text-xl">Instant Cakes Delivery</Link>
              <p className="mt-3 max-w-sm text-sm text-[#d7e0e5]">A cake for the people, milestones and moments worth celebrating.</p>
            </div>
            <div>
              <h2 className="font-semibold mb-3">Explore</h2>
              <div className="grid gap-2 text-sm text-[#d7e0e5]"><Link href="/cakes">All cakes</Link><Link href="/cart">Your cart</Link><Link href="/account">Your account</Link></div>
            </div>
            <div>
              <h2 className="font-semibold mb-3">Your order</h2>
              <div className="grid gap-2 text-sm text-[#d7e0e5]"><Link href="/track">Track an order</Link><Link href="/account/orders">Order history</Link></div>
            </div>
          </div>
          <div className="container pb-7 text-xs text-[#d7e0e5]">© {new Date().getFullYear()} Instant Cakes Delivery</div>
        </footer>
      </body>
    </html>
  )
}
