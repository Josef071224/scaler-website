'use client'

import { useState } from 'react'
import DemoTypeSelect from '@/components/DemoTypeSelect'

export default function BookDemoPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    demoType: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/send-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setSuccess(true)
        setFormData({ name: '', email: '', company: '', phone: '', demoType: '', message: '' })
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // 🔎 enkel validering för Step 1
  const canProceedStep1 = formData.name.trim() !== '' && formData.email.trim() !== ''

  return (
    <main className="pt-28 pb-24 relative overflow-hidden">
      {/* 🔥 Bakgrundsglow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-0 w-[600px] h-[600px] bg-emerald-500/20 blur-[200px]" />
        <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-cyan-500/20 blur-[220px]" />
      </div>

      <section className="mx-auto max-w-2xl px-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center">Book Your Demo</h1>
        <p className="mt-3 text-white/70 text-center">
          Fill in your details and choose the type of demo you’d like to see.
        </p>

        {/* Progress bar */}
        <div className="mt-10 flex items-center gap-4">
          <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-emerald-500' : 'bg-white/10'}`} />
          <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-emerald-500' : 'bg-white/10'}`} />
        </div>

        {/* Success message */}
        {success ? (
          <div className="mt-12 p-8 bg-emerald-500/20 border border-emerald-400/30 rounded-xl text-center">
            <h2 className="text-2xl font-semibold text-emerald-400">Thank you!</h2>
            <p className="mt-2 text-white/70">Your demo request has been received. We’ll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 space-y-6">
            {step === 1 && (
              <>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-emerald-500 text-white"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-emerald-500 text-white"
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-emerald-500 text-white"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-emerald-500 text-white"
                />
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className={`w-full py-4 rounded-xl text-lg ${
                    canProceedStep1
                      ? 'btn-primary'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  Next
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <DemoTypeSelect
                  value={formData.demoType}
                  onChangeAction={(val: string) => setFormData({ ...formData, demoType: val })}
                />
                <textarea
                  name="message"
                  placeholder="Additional Notes"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-emerald-500 text-white"
                />
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-xl border border-white/20 text-white/70 hover:bg-white/5 transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 btn-primary py-4 rounded-xl text-lg"
                  >
                    {loading ? 'Sending...' : 'Book Demo'}
                  </button>
                </div>
              </>
            )}
          </form>
        )}
      </section>
    </main>
  )
}
