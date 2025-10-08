// app/(site)/products/websites/page.tsx
'use client'

import { motion } from 'framer-motion'
import ThemeStripe from '@/components/ui/ThemeStripe'
import { themes } from '@/lib/themes'
import Image from 'next/image'

export default function WebsitesPage() {
  const t = themes.websites

  return (
    <main className="pt-28 pb-24 relative overflow-hidden">
      {/* Background – mer färg/glow för att sticka ut från andra pages */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="absolute -top-48 -left-32 w-[720px] h-[720px] bg-indigo-500/30 blur-[220px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="absolute top-24 right-0 w-[820px] h-[820px] bg-blue-500/25 blur-[240px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35 }}
          className="absolute bottom-[-10%] left-1/3 w-[640px] h-[640px] bg-cyan-500/25 blur-[220px]"
        />
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6">
        <ThemeStripe gradient="from-indigo-500 via-blue-500 to-cyan-500" />

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-6 text-4xl md:text-5xl font-bold tracking-tight"
        >
          {t?.title ?? 'Websites that Perform'}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 text-white/70 max-w-2xl"
        >
          {t?.blurb ?? 'From startups to enterprises — we build websites that look stunning, load fast, and convert visitors into customers.'}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="mt-10"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/images/websites-hero.webp"
              alt="Websites – Hero Showcase"
              width={1600}
              height={900}
              quality={100}
              priority
              className="w-full h-auto object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Kort “value list” under hero */}
        <motion.ul
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-white/80"
        >
          <li className="card px-4 py-3">PageSpeed 90+ out-of-the-box</li>
          <li className="card px-4 py-3">Mobile-first, responsive</li>
          <li className="card px-4 py-3">SEO-ready & analytics</li>
          <li className="card px-4 py-3">Design that converts</li>
        </motion.ul>
      </section>

      {/* PROBLEMS → MODERN */}
      <section className="mx-auto max-w-6xl px-6 mt-28">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold"
        >
          From outdated to outstanding
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-3 text-white/70 max-w-3xl"
        >
          We replace slow, confusing websites with fast, elegant experiences that drive measurable growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <Image
            src="/images/websites-problems.webp"
            alt="Before & After – Websites"
            width={1600}
            height={900}
            quality={100}
            className="w-full h-auto object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-transparent to-cyan-500/10" />
        </motion.div>
      </section>

      {/* PROCESS – Plan → Design → Build */}
      <section className="mx-auto max-w-6xl px-6 mt-28 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <h3 className="text-2xl font-semibold">A process made for results</h3>
          <p className="mt-3 text-white/70">
            We combine clear specs, modern design systems and battle-tested tech to deliver fast websites that scale.
          </p>
          <ul className="mt-6 space-y-3 text-white/80">
            <li><span className="text-blue-300">Plan:</span> goals, IA, tracking, metrics</li>
            <li><span className="text-blue-300">Design:</span> wireframes → hi-fi UI</li>
            <li><span className="text-blue-300">Build:</span> Next.js, Tailwind, best-in-class perf</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="order-1 lg:order-2"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/images/websites-process.webp"
              alt="Process – Plan, Design, Build"
              width={1600}
              height={900}
              quality={100}
              className="w-full h-auto object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-4xl px-6 mt-28 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xl italic text-white/80"
        >
          “We went from a clunky, slow site to a lightning-fast platform that doubled our inbound
          leads. Scaler delivered beyond expectations.”
        </motion.blockquote>
        <p className="mt-4 text-white/60">— Founder, Tech Startup</p>
      </section>

      {/* Final CTA */}
      <section className="relative py-40 text-center px-6 mt-28">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_50%,rgba(99,102,241,0.22),rgba(6,182,212,0.14)_60%,transparent_75%)] blur-[4px] -z-10" />
        <motion.h2
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative text-4xl font-bold"
        >
          Let’s build your next website
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto"
        >
          Stop losing leads to outdated design and slow load times. Let’s create something powerful together.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-8"
        >
          <a
            href="/demo"
            className="btn-primary px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_44px_#3B82F6]/60 transition"
          >
            Book Demo
          </a>
        </motion.div>
      </section>
    </main>
  )
}
