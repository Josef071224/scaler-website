// app/(site)/products/content-studio/page.tsx
'use client'

import { motion } from 'framer-motion'
import ThemeStripe from '@/components/ui/ThemeStripe'
import { themes } from '@/lib/themes'
import Image from 'next/image'

export default function ContentStudioPage() {
  const t = themes.contentStudio

  return (
    <main className="pt-28 pb-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute -top-40 left-0 w-[600px] h-[600px] bg-purple-500/30 blur-[200px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute top-20 right-0 w-[700px] h-[700px] bg-pink-500/30 blur-[220px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-fuchsia-500/20 blur-[200px]"
        />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6">
        <ThemeStripe gradient="from-fuchsia-500 via-purple-500 to-pink-500" />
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
            src="/images/content-studio.webp"
            alt="AI Support Agent"
            width={1200}
            height={800}
            quality={95}
            className="w-full h-auto rounded-xl shadow-2xl"
          />
          <ul className="space-y-3 text-white/80 text-lg">
            <li>• AI-powered content creation</li>
            <li>• Blogs, ads, and social posts in seconds</li>
            <li>• SEO optimization built-in</li>
            <li>• Consistent brand voice across channels</li>
            <li>• Saves hours of manual work</li>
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
          <h2 className="text-2xl font-semibold">Create better, faster</h2>
          <p className="mt-2 text-white/70">
            See how our Content Studio can help you scale content without sacrificing quality.
          </p>
          <a
            href="/demo"
            className="btn-primary mt-6 inline-block px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#D946EF]/60 transition"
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
          From idea to published content — watch how Scaler’s Content Studio generates,
          optimizes, and personalizes content in minutes.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-10"
        >
          <Image
            src="/images/content-studio-mockup.webp"
            alt="Content Studio"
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
            title: 'Multi-channel publishing',
            desc: 'Create once, publish everywhere — from blogs to LinkedIn and Instagram.',
          },
          {
            title: 'SEO-first approach',
            desc: 'Every piece is optimized for search engines right out of the box.',
          },
          {
            title: 'Brand consistency',
            desc: 'Ensure your voice stays consistent across all campaigns and formats.',
          },
          {
            title: 'Creative freedom',
            desc: 'Brainstorm new ideas and generate fresh angles with AI assistance.',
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
            <h3 className="text-xl font-semibold text-fuchsia-400">{f.title}</h3>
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
          “We scaled our content production 5× without hiring new staff.
          Scaler’s Content Studio is a game-changer.”
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-4 text-white/60"
        >
          — Marketing Director, E-commerce
        </motion.p>
      </section>

      {/* Final CTA */}
      <section className="relative py-40 text-center px-6 mt-32">
        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/20 via-purple-500/20 to-pink-500/20 blur-3xl -z-10" />
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative text-4xl font-bold"
        >
          Let’s create something amazing
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-4 text-lg text-white/70 max-w-2xl mx-auto"
        >
          Stop wasting hours on repetitive tasks. Focus on creativity while AI takes care of the rest.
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
            className="btn-primary px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-[0_0_40px_#D946EF]/60 transition"
          >
            Book Demo
          </a>
        </motion.div>
      </section>
    </main>
  )
}
