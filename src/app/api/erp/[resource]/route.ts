import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { erpResourceTables } from '@/lib/erp/api-config';

type RouteContext = {
  params: Promise<{ resource: string }>;
};

async function getTenantContext() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { supabase, error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('school_id, branch_id, role')
    .eq('id', user.id)
    .maybeSingle();

  if (profileError) {
    return { supabase, error: NextResponse.json({ error: profileError.message }, { status: 500 }) };
  }

  return { supabase, user, profile };
}

export async function GET(request: Request, context: RouteContext) {
  const { resource } = await context.params;
  const table = erpResourceTables[resource];

  if (!table) {
    return NextResponse.json({ error: 'Unknown ERP resource' }, { status: 404 });
  }

  try {
    const tenant = await getTenantContext();
    if ('error' in tenant && tenant.error) return tenant.error;

    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    const limit = Math.min(Number(searchParams.get('limit') ?? 50), 200);

    let query = tenant.supabase.from(table).select('*').limit(limit).order('created_at', { ascending: false });

    if (tenant.profile?.school_id) {
      query = query.eq('school_id', tenant.profile.school_id);
    }

    if (q) {
      query = query.or(`name.ilike.%${q}%,title.ilike.%${q}%,full_name.ilike.%${q}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Request failed' }, { status: 500 });
  }
}

export async function POST(request: Request, context: RouteContext) {
  const { resource } = await context.params;
  const table = erpResourceTables[resource];

  if (!table) {
    return NextResponse.json({ error: 'Unknown ERP resource' }, { status: 404 });
  }

  try {
    const tenant = await getTenantContext();
    if ('error' in tenant && tenant.error) return tenant.error;

    const body = await request.json();
    const payload = {
      ...body,
      school_id: body.school_id ?? tenant.profile?.school_id,
      branch_id: body.branch_id ?? tenant.profile?.branch_id ?? undefined,
    };

    const { data, error } = await tenant.supabase.from(table).insert(payload).select('*').single();
    if (error) throw error;

    await tenant.supabase.from('audit_logs').insert({
      school_id: payload.school_id,
      actor_id: tenant.user?.id,
      action: `${resource}.create`,
      entity_table: table,
      entity_id: data.id,
      after_data: data,
    });

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Request failed' }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const { resource } = await context.params;
  const table = erpResourceTables[resource];

  if (!table) {
    return NextResponse.json({ error: 'Unknown ERP resource' }, { status: 404 });
  }

  try {
    const tenant = await getTenantContext();
    if ('error' in tenant && tenant.error) return tenant.error;

    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: 'Missing record id' }, { status: 400 });
    }

    const { data, error } = await tenant.supabase
      .from(table)
      .update(body)
      .eq('id', body.id)
      .select('*')
      .single();

    if (error) throw error;

    await tenant.supabase.from('audit_logs').insert({
      school_id: tenant.profile?.school_id,
      actor_id: tenant.user?.id,
      action: `${resource}.update`,
      entity_table: table,
      entity_id: data.id,
      after_data: data,
    });

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Request failed' }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const { resource } = await context.params;
  const table = erpResourceTables[resource];

  if (!table) {
    return NextResponse.json({ error: 'Unknown ERP resource' }, { status: 404 });
  }

  try {
    const tenant = await getTenantContext();
    if ('error' in tenant && tenant.error) return tenant.error;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing record id' }, { status: 400 });
    }

    const { data, error } = await tenant.supabase
      .from(table)
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id)
      .select('*')
      .single();

    if (error) throw error;

    await tenant.supabase.from('audit_logs').insert({
      school_id: tenant.profile?.school_id,
      actor_id: tenant.user?.id,
      action: `${resource}.soft_delete`,
      entity_table: table,
      entity_id: id,
      after_data: data,
    });

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Request failed' }, { status: 500 });
  }
}

