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
    const prompt = String(body.prompt ?? '').slice(0, 4000);
    const feature = String(body.feature ?? 'chatbot_assistant');

    const { data: profile } = await supabase
      .from('profiles')
      .select('school_id')
      .eq('id', user.id)
      .maybeSingle();

    const response = {
      role: 'assistant',
      content: `AI draft for ${feature}: ${prompt ? 'Review the request, inspect tenant data, and return a grounded campus recommendation.' : 'Ask a campus question to begin.'}`,
      recommendations: [
        'Verify the source records before publishing AI output.',
        'Log human approval for high-impact student, finance, or disciplinary decisions.',
        'Use parent-friendly language for external summaries.',
      ],
    };

    await supabase.from('ai_usage_logs').insert({
      school_id: profile?.school_id,
      user_id: user.id,
      feature,
      model: body.model ?? 'provider-ready',
      prompt_tokens: Math.ceil(prompt.length / 4),
      completion_tokens: 96,
      metadata: { prompt, response },
    });

    return NextResponse.json({ data: response });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'AI request failed' }, { status: 500 });
  }
}

