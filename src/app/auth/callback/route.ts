import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isCampusRole, roleHomePath } from '@/types/auth';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next');

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      const role = isCampusRole(profile?.role) ? profile.role : 'school_admin';
      return NextResponse.redirect(new URL(next || roleHomePath[role], requestUrl.origin));
    }
  }

  return NextResponse.redirect(new URL('/sign-up-login-screen', requestUrl.origin));
}

