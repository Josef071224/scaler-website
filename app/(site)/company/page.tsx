// app/(site)/company/page.tsx
'use client'

import ThemeStripe from '@/components/ui/ThemeStripe'
import { motion } from 'framer-motion'

export default function CompanyPage() {
  return (
    <main className="relative bg-black text-white overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-6">
        {/* Multi glow */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-emerald-500/30 blur-[200px] animate-pulse" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-cyan-500/30 blur-[200px] animate-pulse delay-500" />
        <div className="absolute bottom-0 left-1/2 w-[700px] h-[700px] bg-purple-500/20 blur-[240px]" />
        <ThemeStripe gradient="from-cyan-400/30 via-purple-500/20 to-emerald-400/20" />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-5xl md:text-6xl font-bold tracking-tight"
        >
          We’re building with scale in mind
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mt-6 text-lg text-white/70 max-w-2xl"
        >
          Scaler is not just another tech company — we are shaping how businesses
          will grow with AI in the years to come.
        </motion.p>
      </section>

      {/* Story full width */}
      <section className="relative max-w-5xl mx-auto px-6 py-32 space-y-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-emerald-400">August 2025 → Founded</h2>
          <p className="mt-3 text-white/70">
            Started in August 2025 with a vision to merge design and AI into real business results.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-500/20 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-cyan-400">2025 → Launch</h2>
          <p className="mt-3 text-white/70">
            Releasing our first AI-powered support agents and scalable websites.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative p-8 rounded-2xl bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/20 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-purple-400">Future →</h2>
          <p className="mt-3 text-white/70">
            Expanding globally — always keeping scale at the core of everything we build.
          </p>
        </motion.div>
      </section>

      {/* Vision / Quote */}
      <section className="relative text-center py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-emerald-500/10 blur-[200px]" />
        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative text-2xl md:text-3xl font-semibold text-white/90 italic max-w-3xl mx-auto"
        >
          "AI will not replace people — but people using AI will replace those who don’t."
        </motion.blockquote>
      </section>

      {/* Unique CTA */}
      <section className="relative py-40 text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl animate-pulse" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative text-4xl font-bold"
        >
          Be part of our journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto"
        >
          Whether you want to collaborate, partner, or explore our AI solutions —
          let’s build the future together.
        </motion.p>
        <div className="relative mt-10 flex justify-center">
          <a
            href="/demo"
            className="btn-primary px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_45px_#00E0B8]/60 transition"
          >
            Book a Demo
          </a>
        </div>
      </section>
    </main>
  )
}
