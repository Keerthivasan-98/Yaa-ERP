import { NextResponse } from 'next/server';
import { type Enquiry, enquirySchema } from '@/lib/enquiry';
import { mailEnquiry, mailReady } from '@/lib/mail';

const WINDOW_MS = 10 * 60 * 1000;

const LIMIT = 5;

/** Simple per-server limit. Behind several servers, use the host's rate limiting as well. */
const hits = new Map<string, number[]>();

const limited = (ip: string) => {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
};

const webhook = process.env.ENQUIRY_WEBHOOK_URL;

const postEnquiry = async (url: string, enquiry: Enquiry) => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`status ${res.status}`);
};

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (body?.website) return NextResponse.json({ ok: true }); // hidden field filled in: a bot
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  if (limited(req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'))
    return NextResponse.json({ error: 'too_many' }, { status: 429 });

  if (!mailReady && !webhook) {
    console.error('Enquiry not delivered: set SMTP_HOST, SMTP_USER and SMTP_PASS.');
    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  }
  try {
    if (mailReady) await mailEnquiry(parsed.data);
    else await postEnquiry(webhook!, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Enquiry delivery failed:', e);
    return NextResponse.json({ error: 'delivery_failed' }, { status: 502 });
  }
}
