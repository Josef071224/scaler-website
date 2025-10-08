// app/components/sections/Story.tsx
'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Story() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.2'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['-10%', '0%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['10%', '0%'])
  const o = useTransform(scrollYProgress, [0, 1], [0, 1])

  const Item = ({ title, text, align }: { title: string; text: string; align: 'left' | 'right' }) => (
    <motion.div style={{ opacity: o, x: align === 'left' ? x1 : x2 }} className="card p-8">
      <h3 className="text-2xl font-semibold mb-2">{title}</h3>
      <p className="text-white/70 leading-relaxed">{text}</p>
    </motion.div>
  )

  return (
    <section id="story" ref={ref} className="mx-auto max-w-7xl px-6 py-28 grid gap-6 md:grid-cols-2">
      <Item title="AI-agenter som konverterar" align="left" text="Chat- och automationsagenter som bokar möten, följer upp leads och driver affärer." />
      <Item title="Blixtsnabba hemsidor" align="right" text="Next.js, edge-rendering och Core Web Vitals i topp – för SEO och premiumkänsla." />
      <Item title="No-code kontroll" align="left" text="Ändra copy, pris och agentlogik utan utvecklare. Full kontroll, noll friktion." />
      <Item title="Trygg implementering" align="right" text="GDPR, mätning och fallback-flöden på plats. Vi bygger för affärskritiska miljöer." />
    </section>
  )
}
