import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const supabase = createAdminClient();
    const subscription = body.payload?.subscription?.entity;

    if (!subscription) {
      return NextResponse.json({ received: true, ignored: true });
    }

    await supabase
      .from('subscriptions')
      .update({
        status: subscription.status,
        current_period_start: subscription.current_start ? new Date(subscription.current_start * 1000).toISOString() : null,
        current_period_end: subscription.current_end ? new Date(subscription.current_end * 1000).toISOString() : null,
      })
      .eq('razorpay_subscription_id', subscription.id);

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Subscription webhook failed' }, { status: 500 });
  }
}
