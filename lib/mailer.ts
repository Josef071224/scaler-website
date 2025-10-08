// lib/mailer.ts
import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: Number(process.env.EMAIL_SERVER_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
})

export async function sendMail(opts: { to: string; subject: string; html: string }) {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  })
}

export function purchaseHtml(params: {
  name?: string | null
  plan: "ai-agents" | "websites" | "ultra"
  oneTimeSEK: number
  recurringSEK: number
}) {
  const planLabel =
    params.plan === "ai-agents" ? "AI Agents" :
    params.plan === "websites" ? "Websites" : "Ultra"

  return `
  <div style="background:#0b0b0b;color:#fff;padding:24px;font-family:Space Grotesk,Inter,system-ui,Segoe UI,Arial,sans-serif">
    <div style="max-width:640px;margin:0 auto;border:1px solid rgba(255,255,255,0.12);border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))">
      <div style="padding:24px 24px 8px">
        <img src="${process.env.NEXT_PUBLIC_APP_URL}/icon.svg" width="28" height="28" alt="Scaler" style="display:block;opacity:.9"/>
        <h1 style="margin:16px 0 0;font-size:24px;line-height:1.2">Thanks for your purchase</h1>
        <p style="margin:8px 0 0;color:rgba(255,255,255,.7)">${
          params.name ? `Hi ${params.name},` : "Hi,"
        } your plan is now active.</p>
      </div>
      <div style="padding:16px 24px 0">
        <div style="border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:16px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-weight:700;font-size:16px">${planLabel}</div>
              <div style="color:rgba(255,255,255,.65);font-size:13px;margin-top:4px">
                One-time setup: ${params.oneTimeSEK.toLocaleString("sv-SE")} kr<br/>
                Subscription: ${params.recurringSEK.toLocaleString("sv-SE")} kr / month
              </div>
            </div>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" 
               style="background:#00e0b8;color:#000;text-decoration:none;font-weight:700;padding:10px 14px;border-radius:10px;display:inline-block">
              Open dashboard
            </a>
          </div>
        </div>
        <p style="margin:16px 0 0;color:rgba(255,255,255,.6);font-size:13px">
          You can manage billing, receipts and plan changes anytime inside your dashboard.
        </p>
      </div>
      <div style="padding:24px;color:rgba(255,255,255,.45);font-size:12px">
        © ${new Date().getFullYear()} Scaler — All rights reserved.
      </div>
    </div>
  </div>`
}

export function canceledHtml(params: { name?: string | null; planLabel: string }) {
  return `
  <div style="background:#0b0b0b;color:#fff;padding:24px;font-family:Space Grotesk,Inter,system-ui,Segoe UI,Arial,sans-serif">
    <div style="max-width:640px;margin:0 auto;border:1px solid rgba(255,255,255,0.12);border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))">
      <div style="padding:24px 24px 8px">
        <img src="${process.env.NEXT_PUBLIC_APP_URL}/icon.svg" width="28" height="28" alt="Scaler" style="display:block;opacity:.9"/>
        <h1 style="margin:16px 0 0;font-size:24px;line-height:1.2">Subscription canceled</h1>
        <p style="margin:8px 0 0;color:rgba(255,255,255,.7)">
          ${params.name ? `Hi ${params.name},` : "Hi,"} your ${params.planLabel} subscription has been canceled.
        </p>
      </div>
      <div style="padding:16px 24px 0">
        <p style="margin:0 0 8px;color:rgba(255,255,255,.7)">We’re here if you need help coming back.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/demo"
           style="background:#fff;color:#000;text-decoration:none;font-weight:700;padding:10px 14px;border-radius:10px;display:inline-block">
           Book a follow-up
        </a>
      </div>
      <div style="padding:24px;color:rgba(255,255,255,.45);font-size:12px">
        © ${new Date().getFullYear()} Scaler — All rights reserved.
      </div>
    </div>
  </div>`
}
