// app/(site)/products/page.tsx
import Link from 'next/link'
import { themes } from '@/lib/themes'


export default function ProductsPage() {
return (
<main className="mx-auto max-w-7xl px-6 pt-28 pb-24">
<h1 className="text-4xl md:text-5xl font-bold tracking-tight">Products</h1>
<p className="mt-2 text-white/70 max-w-2xl">Våra AI‑drivna produkter och webbtjänster – byggda för konvertering, support och content.</p>
<div className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-3">
{Object.values(themes).map(t => (
<Link key={t.slug} href={`/products/${t.slug}`} className="card p-6 hover:bg-white/10 transition">
<div className="h-28 rounded-2xl mb-4" style={{background: t.gradient}} />
<h3 className="text-xl font-semibold">{t.title}</h3>
<p className="text-white/70 mt-1">{t.blurb}</p>
</Link>
))}
</div>
</main>
)
}