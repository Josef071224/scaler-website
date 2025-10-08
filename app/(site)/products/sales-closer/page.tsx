// app/(site)/products/sales-closer/page.tsx
'use client'

import { motion } from 'framer-motion'
import ThemeStripe from '@/components/ui/ThemeStripe'
import { themes } from '@/lib/themes'
import Image from 'next/image'

export default function SalesCloserPage() {
  const t = themes.salesCloser

  return (
    <main className="pt-28 pb-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-0 w-[600px] h-[600px] bg-orange-500/30 blur-[200px]" />
        <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-red-500/20 blur-[220px]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6">
        <ThemeStripe gradient="from-red-500 via-orange-500 to-amber-500" />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6 text-4xl md:text-5xl font-bold tracking-tight"
        >
          {t.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-3 text-white/70 max-w-2xl"
        >
          {t.blurb}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-10 grid gap-8 md:grid-cols-2 items-center"
        >
          <Image
            src="/images/sales-closer-mockup.webp"
            alt="Sales Closer"
            width={1200}
            height={800}
            quality={100}
            priority
            className="rounded-2xl shadow-2xl border border-white/10 object-contain mx-auto"
          />

          <ul className="space-y-3 text-white/80 text-lg">
            <li>• AI-powered pitch analysis</li>
            <li>• Identifies buyer intent signals</li>
            <li>• Personalized follow-up sequences</li>
            <li>• Real-time objection handling</li>
            <li>• Closes deals faster 🚀</li>
          </ul>
        </motion.div>

        {/* CTA highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 p-8 bg-white/5 rounded-2xl border border-white/10 text-center shadow-xl"
        >
          <h2 className="text-2xl font-semibold">Ready to close more deals?</h2>
          <p className="mt-2 text-white/70">
            See how our AI Sales Closer can supercharge your sales team.
          </p>
          <a
            href="/demo"
            className="btn-primary mt-6 inline-block px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#FF4500]/60 transition"
          >
            Book Demo
          </a>
        </motion.div>
      </section>

      {/* Demo Section */}
      <section className="mx-auto max-w-6xl px-6 mt-32">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold"
        >
          See it in action
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 text-white/70 max-w-3xl"
        >
          Here’s how Scaler’s AI Sales Closer supports your reps in real time –
          analyzing calls, emails, and chats to maximize conversions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-10"
        >
          <Image
            src="/images/sales-closer.webp"
            alt="Sales Closer"
            width={1200}
            height={800}
            quality={100}
            priority
            className="rounded-2xl shadow-2xl border border-white/10 object-contain mx-auto"
          />
        </motion.div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 mt-32 grid md:grid-cols-2 gap-12">
        {[
          {
            title: 'Real-time call insights',
            desc: 'Detects sentiment, keywords, and intent during calls so reps can adapt instantly.',
          },
          {
            title: 'Objection handling',
            desc: 'Provides AI-backed responses when a buyer raises common objections.',
          },
          {
            title: 'Automated follow-up',
            desc: 'Drafts personalized follow-up emails and reminders to keep prospects engaged.',
          },
          {
            title: 'Analytics dashboard',
            desc: 'Gives managers a clear view of pipeline health and conversion metrics.',
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="p-6 bg-white/5 rounded-xl border border-white/10 shadow-lg hover:bg-white/10 transition"
          >
            <h3 className="text-xl font-semibold text-orange-400">{f.title}</h3>
            <p className="mt-2 text-white/70">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-4xl px-6 mt-32 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-xl italic text-white/80"
        >
          “Our sales cycle shrunk by 30% after implementing Scaler’s AI Sales Closer.
          It’s like having a senior coach in every call.”
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-4 text-white/60"
        >
          — Head of Sales, B2B SaaS
        </motion.p>
      </section>

      {/* Final CTA */}
      <section className="relative py-40 text-center px-6 mt-32">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-red-500/20 to-amber-500/20 blur-3xl -z-10" />
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative text-4xl font-bold"
        >
          Close deals faster with AI
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto"
        >
          Ready to give your sales team superpowers? Let’s talk.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative mt-8"
        >
          <a
            href="/demo"
            className="btn-primary px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#FF4500]/60 transition"
          >
            Book Demo
          </a>
        </motion.div>
      </section>
    </main>
  )
}
