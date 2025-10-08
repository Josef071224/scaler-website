import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
export const runtime = 'nodejs'  // VIKTIGT för Vercel

export async function POST(req: Request) {
  const { name, email, company, phone, demoType, message } = await req.json()

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; background: #0f172a; color: white; border-radius: 12px;">
      <h2 style="color: #10b981;">New Demo Booking</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Demo Type:</strong> ${demoType}</p>
      <p><strong>Message:</strong><br/>${message || 'No message provided'}</p>
      <hr style="margin: 20px 0; border: 0; border-top: 1px solid #334155;" />
      <p style="font-size: 14px; color: #94a3b8;">Scaler – Smarter Growth with AI</p>
    </div>
  `

  try {
    await transporter.sendMail({
      from: `"Scaler Demos" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New Demo Request: ${demoType}`,
      html,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Email failed' }, { status: 500 })
  }
}
