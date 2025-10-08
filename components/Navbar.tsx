// components/Navbar.tsx
'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Image from 'next/image' 
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = 'text-sm text-white/80 hover:text-white transition tracking-tight'

  return (
    <header className={`nav-transparent ${scrolled ? 'nav-glass' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/icon.svg" alt="Scaler" width={24} height={24} />
            <span className="font-bold tracking-tight">Scaler</span>
          </Link>

          {/* Nav – ren desktop-stil även på mobil (wrap) */}
          <nav className="flex items-center gap-6 flex-wrap">
            {/* Products-dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <span className={`${link} cursor-default`}>Products ▾</span>

              {productsOpen && (
                <>
                  <div
                    className="absolute -left-4 top-full h-8 w-[260px]"
                    aria-hidden
                  />
                  <div className="absolute top-8 -left-4 w-[260px] p-2 card transition-opacity z-[60] bg-black/80 backdrop-blur-md rounded-xl border border-white/10">
                    <ul className="text-sm">
                      <li>
                        <Link className="block px-3 py-2 hover:bg-white/10 rounded-lg" href="/products">
                          All Products
                        </Link>
                      </li>
                      <li>
                        <Link className="block px-3 py-2 hover:bg-white/10 rounded-lg" href="/products/sales-closer">
                          Sales Closer
                        </Link>
                      </li>
                      <li>
                        <Link className="block px-3 py-2 hover:bg-white/10 rounded-lg" href="/products/support-agent">
                          24/7 Support Agent
                        </Link>
                      </li>
                      <li>
                        <Link className="block px-3 py-2 hover:bg-white/10 rounded-lg" href="/products/content-studio">
                          Content Studio
                        </Link>
                      </li>
                      <li className="my-2 border-t border-white/10" />
                      <li>
                        <Link className="block px-3 py-2 hover:bg-white/10 rounded-lg" href="/websites">
                          Websites
                        </Link>
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </div>

            <Link href="/solutions" className={link}>Solutions</Link>
            <Link href="/company" className={link}>Company</Link>
            <Link href="/demo" className="btn-primary">Book Demo</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
