import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

type RouteContext = {
  params: Promise<{ provider: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  const { provider } = await context.params;
  const payload = await request.json();
  const supabase = createAdminClient();

  await supabase.from('integration_sync_jobs').insert({
    provider,
    sync_type: 'webhook',
    status: 'received',
    payload,
  });

  return NextResponse.json({ received: true, provider });
}
