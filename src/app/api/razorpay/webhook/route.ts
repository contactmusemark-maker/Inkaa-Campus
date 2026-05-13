import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  const signature = request.headers.get('x-razorpay-signature');
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const rawBody = await request.text();

  if (!signature || !secret) {
    return NextResponse.json({ error: 'Webhook signature configuration missing' }, { status: 400 });
  }

  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  if (expected !== signature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  const payment = event.payload?.payment?.entity;
  const supabase = createAdminClient();

  if (payment) {
    await supabase.from('payments').upsert(
      {
        provider: 'razorpay',
        provider_payment_id: payment.id,
        provider_order_id: payment.order_id,
        amount: Number(payment.amount ?? 0) / 100,
        currency: payment.currency ?? 'INR',
        status: payment.status ?? event.event,
        paid_at: payment.captured ? new Date((payment.created_at ?? Date.now() / 1000) * 1000).toISOString() : null,
        metadata: event,
      },
      { onConflict: 'provider_payment_id' },
    );
  }

  return NextResponse.json({ received: true });
}
