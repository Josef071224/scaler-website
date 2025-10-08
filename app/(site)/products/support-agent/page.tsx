// app/(site)/products/support-agent/page.tsx
'use client'

import { motion } from 'framer-motion'
import ThemeStripe from '@/components/ui/ThemeStripe'
import { themes } from '@/lib/themes'
import Image from 'next/image'

export default function SupportAgentPage() {
  const t = themes.supportAgent

  return (
    <main className="pt-28 pb-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-0 w-[600px] h-[600px] bg-emerald-500/30 blur-[200px]" />
        <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-cyan-500/20 blur-[220px]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6">
        <ThemeStripe gradient={t.gradient} />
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
            src="/images/support-agent.webp"
            alt="Support Agent"
            width={1200}
            height={800}
            quality={100}
            priority
            className="rounded-2xl shadow-2xl border border-white/10 object-contain mx-auto"
          />
          <ul className="space-y-3 text-white/80 text-lg">
            <li>• Direkt support i chat</li>
            <li>• Flera språk & kanaler</li>
            <li>• Reducerar tickets med ~45%</li>
            <li>• Integreras med CRM & Helpdesk</li>
            <li>• Alltid tillgänglig – 24/7</li>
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
          <h2 className="text-2xl font-semibold">Ready to experience it?</h2>
          <p className="mt-2 text-white/70">
            See how our AI Support Agent can transform your customer service.
          </p>
          <a
            href="/demo"
            className="btn-primary mt-6 inline-block px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#00E0B8]/60 transition"
          >
            Book Demo
          </a>
        </motion.div>
      </section>

      {/* See it in action */}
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
          This is how Scaler’s AI Support Agent engages in real conversations –
          always available, always on-brand, and always helpful.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-10"
        >
          <Image
            src="/images/chatbot-mockup.webp"
            alt="AI Support Agent"
            width={1200}
            height={800}
            quality={95}
            className="w-full h-auto rounded-xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 mt-32 grid md:grid-cols-2 gap-12">
        {[
          {
            title: 'Trained on your data',
            desc: 'Learns from your help center and ticket history to provide accurate, personalized answers instantly.',
          },
          {
            title: 'Integrates anywhere',
            desc: 'Works seamlessly on your website, in your app, or connected directly to your CRM and tools.',
          },
          {
            title: 'Human handover',
            desc: 'When needed, the AI passes the conversation to a human agent with full context preserved.',
          },
          {
            title: 'Continuous learning',
            desc: 'The more interactions it handles, the better it becomes – improving every single day.',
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
            <h3 className="text-xl font-semibold text-emerald-400">{f.title}</h3>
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
          “Scaler’s AI Support Agent reduced our support tickets by 40% in the
          first month. Our customers love the instant replies.”
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-4 text-white/60"
        >
          — Operations Manager, SaaS Company
        </motion.p>
      </section>

      {/* Final CTA */}
      <section className="relative py-40 text-center px-6 mt-32">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-teal-500/20 blur-3xl -z-10" />
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative text-4xl font-bold"
        >
          Let’s talk about your support
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto"
        >
          Book a demo and discover what AI-driven support can do for your business.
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
            className="btn-primary px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#00E0B8]/60 transition"
          >
            Book Demo
          </a>
        </motion.div>
      </section>
    </main>
  )
}
