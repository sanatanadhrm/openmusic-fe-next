// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
const PROTECTED_ROUTES = ['/playlists'];
const PUBLIC_ROUTES = ['/login', '/register', '/'];

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value || request.cookies.get('accessToken')?.value;
    console.log(token, "tokennnnn")
    const { pathname } = request.nextUrl;

    // 1. Tentukan Rute Privat & Rute Auth
    const isProtectedRoute = [...PROTECTED_ROUTES].some((route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    );
    const isAuthRoute = [...PUBLIC_ROUTES].some((route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    );
    console.log(isProtectedRoute, token)
    // 🔴 Kasus 1: Coba akses rute privat tanpa token
    if (isProtectedRoute && !token) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // 🟢 Kasus 2: Coba akses /login padahal sudah punya token
    if (isAuthRoute && token) {
        return NextResponse.redirect(new URL('/playlists', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/playlists/:path*', '/login', '/register', '/'],
};