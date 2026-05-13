import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { isCampusRole, roleHomePath } from '@/types/auth';

const protectedRoutes = [
  '/dashboard',
  '/school-admin-dashboard',
  '/student-management',
  '/staff-management',
  '/attendance',
  '/fees-finance',
  '/exams-results',
  '/timetable-management',
  '/library-management',
  '/hostel-management',
  '/transport-management',
  '/ai-dashboard',
  '/ai-admissions',
  '/parent-portal',
  '/student-portal',
  '/communications',
  '/advanced-operations',
  '/compliance-reporting',
  '/integrations',
  '/super-admin',
];
const authRoutes = ['/sign-up-login-screen', '/forgot-password'];

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return response;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const pathname = request.nextUrl.pathname;
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (!user && isProtected) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/sign-up-login-screen';
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (user && isAuthRoute) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const role = isCampusRole(profile?.role) ? profile.role : 'school_admin';
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = roleHomePath[role];
    homeUrl.search = '';
    return NextResponse.redirect(homeUrl);
  }

  return response;
}
