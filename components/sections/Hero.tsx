// components/sections/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center min-h-[90vh] overflow-hidden">
      {/* 🔥 Animated background glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-emerald-500/20 blur-[160px] animate-pulse" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[180px] animate-pulse delay-700" />
      </div>

      {/* Content */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-5xl md:text-6xl font-bold tracking-tight"
      >
        Scale smarter with AI.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative mt-6 text-lg text-white/70 max-w-2xl"
      >
        Websites and AI agents that don’t just look good — they deliver measurable
        results and help your business grow.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative mt-10"
      >
        <Link
          href="/demo"
          className="btn-primary inline-block px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_35px_#00E0B8]/60 transition"
        >
          Book Your Demo
        </Link>
      </motion.div>
    </section>
  )
}
