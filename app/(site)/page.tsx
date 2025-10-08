// app/(site)/page.tsx
import Hero from '@/components/sections/Hero'
import ThemeStripe from '@/components/ui/ThemeStripe'

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-black bg-gradient-to-b from-black via-[#00110e] to-black text-white">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-28 pb-40">
        <Hero />
      </section>

      {/* 01 The Problem */}
      <section className="mx-auto max-w-5xl px-6 py-40">
        <ThemeStripe gradient="from-emerald-400/30 via-teal-500/20 to-transparent" />
        <h2 className="mt-6 text-3xl md:text-4xl font-bold tracking-tight">
          01 <span className="text-emerald-400">The Problem</span>
        </h2>
        <p className="mt-6 text-lg text-white/70 max-w-3xl leading-relaxed">
          Buying websites and AI solutions often feels risky. Prices are unclear,
          quotes are hard to compare, and businesses fear paying too much and still
          getting poor results. Many struggle with transparency, quality, and finding
          a solution that truly delivers ROI.
        </p>
      </section>

      {/* 02 Our Solution */}
      <section className="mx-auto max-w-5xl px-6 py-40">
        <ThemeStripe gradient="from-cyan-400/30 via-sky-500/20 to-transparent" />
        <h2 className="mt-6 text-3xl md:text-4xl font-bold tracking-tight">
          02 <span className="text-cyan-400">Our Solution</span>
        </h2>
        <p className="mt-6 text-lg text-white/70 max-w-3xl leading-relaxed">
          Businesses want clarity and confidence. A website or AI agent should have
          a fair price, deliver measurable quality, and generate real leads. The goal
          isn’t just another tool – it’s a reliable solution that grows with the company
          and creates long-term value.
        </p>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-40 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent blur-3xl rounded-full" />
        <h2 className="relative text-3xl md:text-4xl font-bold tracking-tight">
          Let’s make it real.
        </h2>
        <p className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto">
          Ready to take the next step? Book a demo and see how Scaler’s AI-driven
          websites and support agents can transform your business.
        </p>
        <div className="relative mt-8">
          <a
            href="/demo"
            className="btn-primary inline-block px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_35px_#00E0B8]/60 transition"
          >
            Book Your Demo
          </a>
        </div>
      </section>
    </main>
  )
}
