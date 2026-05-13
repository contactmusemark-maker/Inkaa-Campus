import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { data: profile } = await supabase
      .from('profiles')
      .select('school_id')
      .eq('id', user.id)
      .maybeSingle();

    const { data, error } = await supabase
      .from('notification_deliveries')
      .insert({
        school_id: profile?.school_id,
        channel: body.channel ?? 'push',
        recipient_type: body.recipient_type ?? 'user',
        recipient_id: body.recipient_id ?? null,
        template_key: body.template_key ?? 'manual',
        payload: body.payload ?? {},
        status: 'queued',
      })
      .select('*')
      .single();

    if (error) throw error;
    return NextResponse.json({ data }, { status: 202 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Notification request failed' }, { status: 500 });
  }
}

