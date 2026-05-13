import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { erpResourceTables } from '@/lib/erp/api-config';
import { toCsv, toHtmlReport } from '@/lib/erp/export';

type RouteContext = {
  params: Promise<{ resource: string }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { resource } = await context.params;
  const table = erpResourceTables[resource];

  if (!table) {
    return NextResponse.json({ error: 'Unknown export resource' }, { status: 404 });
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('school_id')
      .eq('id', user.id)
      .maybeSingle();

    let query = supabase.from(table).select('*').limit(500);
    if (profile?.school_id) query = query.eq('school_id', profile.school_id);

    const { data, error } = await query;
    if (error) throw error;

    const rows = data ?? [];
    const headers = rows[0] ? Object.keys(rows[0]) : ['message'];
    const format = new URL(request.url).searchParams.get('format') ?? 'csv';

    if (format === 'pdf') {
      return new NextResponse(toHtmlReport(`${resource} export`, rows), {
        headers: { 'content-type': 'text/html;charset=utf-8' },
      });
    }

    return new NextResponse(toCsv(headers, rows.length ? rows : [{ message: 'No records found' }]), {
      headers: {
        'content-type': 'text/csv;charset=utf-8',
        'content-disposition': `attachment; filename="${resource}.csv"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Export failed' }, { status: 500 });
  }
}

