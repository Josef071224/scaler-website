// components/sections/ProductsGrid.tsx
import Link from 'next/link'
import { themes } from '@/lib/themes'


export default function ProductsGrid() {
return (
<section className="mx-auto max-w-7xl px-6 py-24">
<h2 className="text-3xl md:text-4xl font-bold tracking-tight">What we sell</h2>
<p className="text-white/70 mt-2 max-w-2xl">AI‑agenter och premiumwebb – allt för att skapa resultat.</p>
<div className="grid gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-3">
{Object.values(themes).map(t => (
<Link key={t.slug} href={`/products/${t.slug}`} className="card p-6 hover:bg-white/10 transition">
<div className="h-28 rounded-2xl mb-4" style={{background: t.gradient}} />
<h3 className="text-xl font-semibold">{t.title}</h3>
<p className="text-white/70 mt-1">{t.blurb}</p>
</Link>
))}
</div>
<div className="mt-10"><a href="/demo" className="btn-primary">Book Demo</a></div>
</section>
)
}