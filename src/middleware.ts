import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('dummy_token')?.value
    const role = request.cookies.get('user_role')?.value

    // Protect admin routes
    if (request.nextUrl.pathname.startsWith('/admin')) {
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url))
        }

        if (role !== 'admin') {
            return NextResponse.redirect(new URL('/dashboard', request.url))
        }
    }

    // Redirect to dashboard if already logged in on login/register pages
    if (['/login', '/register'].includes(request.nextUrl.pathname)) {
        if (token) {
            if (role === 'admin') {
                return NextResponse.redirect(new URL('/admin/dashboard', request.url))
            }
            return NextResponse.redirect(new URL('/dashboard', request.url))
        }
    }

    return NextResponse.next()
}
