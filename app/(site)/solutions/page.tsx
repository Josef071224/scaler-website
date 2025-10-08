'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function SolutionsPage() {
  return (
    <main className="relative bg-black text-white overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex flex-col md:flex-row items-center justify-center gap-12 px-6 max-w-7xl mx-auto">
        {/* Gradient background unique for Solutions */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-amber-500/10 via-pink-500/10 to-indigo-500/10" />
        <div className="absolute -top-40 left-0 w-[500px] h-[500px] bg-amber-500/20 blur-[200px]" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-pink-500/20 blur-[220px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-indigo-500/20 blur-[220px]" />

        <div className="flex-1 text-center md:text-left relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            From Problems to Measurable Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-6 text-lg text-white/70 max-w-xl"
          >
            We take business challenges like unclear pricing, poor UX, and support bottlenecks —
            and turn them into scalable systems that deliver growth and clarity.
          </motion.p>
        </div>
       <motion.div
  initial={{ opacity: 0, x: 40 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="flex-1 relative z-10 flex justify-center"
>
  <Image
    src="/images/solutions-hero.webp" // din PNG / WebP här
    alt="Solutions"
    width={1200}
    height={800}
    quality={100} // 👈 max kvalitet
    priority // 👈 laddas direkt
    className="rounded-2xl shadow-2xl border border-white/10 object-contain"
  />
</motion.div>
      </section>

      {/* Timeline Storytelling */}
      <section className="relative max-w-5xl mx-auto px-6 mt-32">
        <h2 className="text-3xl font-bold text-center">How We Solve It</h2>
        <div className="absolute left-1/2 top-0 w-[3px] h-full bg-gradient-to-b from-amber-400/40 via-pink-400/40 to-indigo-400/40 blur-[2px] -z-10" />

        <div className="mt-12 space-y-16">
          {[
            { title: 'Discovery', desc: 'We analyze your challenges and goals, identifying what holds you back.' },
            { title: 'Strategy', desc: 'We design a plan that combines websites, AI agents, and integrations.' },
            { title: 'Implementation', desc: 'We launch scalable solutions built for long-term results.' },
            { title: 'Optimization', desc: 'We continuously improve based on analytics and feedback.' },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative md:flex items-center gap-12"
            >
              <div className="w-8 h-8 rounded-full bg-amber-400/50 border border-amber-300 shadow-lg" />
              <div className="ml-6">
                <h3 className="text-xl font-semibold text-amber-400">{step.title}</h3>
                <p className="mt-2 text-white/70">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Case Study Block */}
      <section className="relative max-w-6xl mx-auto px-6 mt-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="p-6 bg-gradient-to-tr from-red-500/10 to-amber-500/10 border border-white/10 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold">Before Scaler</h3>
          <p className="mt-3 text-white/70">
            Businesses struggled with unclear costs, poor user experience, and inefficient support.
          </p>
        </div>
        <div className="p-6 bg-gradient-to-tr from-amber-500/10 via-pink-500/10 to-indigo-500/10 border border-white/10 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-amber-400">After Scaler</h3>
          <p className="mt-3 text-white/70">
            Clear pricing, optimized websites, and AI agents delivering 24/7 scalable support.
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section className="max-w-6xl mx-auto px-6 mt-32 text-center">
        <h2 className="text-3xl font-bold">Results that Speak</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-10">
          <div className="p-6 rounded-2xl bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-400/20 shadow-lg">
            <p className="text-5xl font-bold text-amber-400">+60%</p>
            <p className="mt-2 text-white/70">Faster Response Time</p>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-b from-pink-500/10 to-transparent border border-pink-400/20 shadow-lg">
            <p className="text-5xl font-bold text-pink-400">45%</p>
            <p className="mt-2 text-white/70">Fewer Support Tickets</p>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-b from-indigo-500/10 to-transparent border border-indigo-400/20 shadow-lg">
            <p className="text-5xl font-bold text-indigo-400">2×</p>
            <p className="mt-2 text-white/70">More Qualified Leads</p>
          </div>
        </div>
      </section>

      {/* Unique CTA */}
      <section className="relative py-40 text-center px-6 mt-32">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-indigo-500/20 blur-3xl -z-10" />
        <h2 className="relative text-4xl font-bold">Let’s solve your challenges</h2>
        <p className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto">
          We’ve helped businesses turn confusion into clarity. Ready to see how Scaler can transform yours?
        </p>
        <div className="relative mt-8">
          <a
            href="/demo"
            className="btn-primary px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#FFC107]/60 transition"
          >
            Book Your Demo
          </a>
        </div>
      </section>
    </main>
  )
}
