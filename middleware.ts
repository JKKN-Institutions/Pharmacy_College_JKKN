import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

/**
 * Middleware to block old WordPress paths and protect the site
 * This runs at the edge before requests reach the Next.js router
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Block old WordPress paths - answer 410 Gone
  const blockedPaths = [
    '/wp-content/',
    '/wp-includes/',
    '/wp-admin/',
    '/wp-json/',
    '/xmlrpc.php',
    '/wp-login.php',
    '/wp-signup.php',
    '/wp-config.php',
    '/wp-trackback.php',
    '/wp-cron.php',
    '/wp-load.php',
    '/wp-mail.php',
    '/wp-settings.php',
    '/wp-blog-header.php',
  ]

  // Check if the current path starts with any blocked path
  const isBlockedPath = blockedPaths.some(blockedPath =>
    pathname.startsWith(blockedPath)
  )

  // The lab page moved to /laboratories/ on 2026-12-31. The old address answers 410 Gone on purpose (not a redirect):
  // Google keeps matching it to an unrelated gambling query, and a redirect would carry that match to the new address.
  const isOldLabPath = pathname === '/lab' || pathname === '/lab/'

  if (isBlockedPath || isOldLabPath) {
    // 410 Gone: these URLs belonged to the old WordPress site and will not come back
    return new NextResponse(null, { status: 410 })
  }

  // Faculty slug redirect (old_slug → new_slug)
  const facultyMatch = pathname.match(/^\/faculty\/([^/]+)\/?$/);
  if (facultyMatch) {
    const slug = facultyMatch[1];
    const supabaseAnon = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookies: { getAll() { return request.cookies.getAll(); }, setAll() {} } }
    );
    const { data } = await supabaseAnon
      .from('faculty_slug_history')
      .select('new_slug')
      .eq('old_slug', slug)
      .single();

    if (data?.new_slug) {
      return NextResponse.redirect(
        new URL(`/faculty/${data.new_slug}/`, request.url),
        301
      );
    }
  }

  // Protect /admin routes (except /admin/login)
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const response = NextResponse.next()

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            )
          },
        },
      }
    )

    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }

    return response
  }

  // Allow all other requests to proceed
  return NextResponse.next()
}

/**
 * Configure which paths the middleware should run on
 * We want to check all paths except static files and API routes
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, fonts, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2)$).*)',
  ],
}
