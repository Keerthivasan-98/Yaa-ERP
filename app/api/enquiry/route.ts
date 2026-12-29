import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/enquiry';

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

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (body?.website) return NextResponse.json({ ok: true }); // hidden field filled in: a bot
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  if (limited(req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'))
    return NextResponse.json({ error: 'too_many' }, { status: 429 });

  const target = process.env.ENQUIRY_WEBHOOK_URL;
  if (!target) {
    console.error('Enquiry not delivered: ENQUIRY_WEBHOOK_URL is not set.');
    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  }
  try {
    const res = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...parsed.data, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Enquiry delivery failed:', e);
    return NextResponse.json({ error: 'delivery_failed' }, { status: 502 });
  }
}
