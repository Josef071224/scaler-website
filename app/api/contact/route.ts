import { NextResponse } from 'next/server'


export async function POST(req: Request) {
const data = await req.json().catch(() => ({}))
// TODO: koppla till Slack/CRM/Email
return NextResponse.json({ ok: true, received: data })
}