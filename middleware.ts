import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";


export async function middleware(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => 
                        request.cookies.set(name, value)
                    );
                    supabaseResponse = NextResponse.next({
                        request,
                    });
                    cookiesToSet.forEach(({ name, value, options }) => 
                        supabaseResponse.cookies.set( name, value, options )
                    );
                }
            }
        }
    )
    //validar y actualizar la sesión del usuario
    const { data: { user } } = await supabase.auth.getUser();

    const pathname = request.nextUrl.pathname;

    const isAuthRoute =
        request.nextUrl.pathname.startsWith('/login') ||
        request.nextUrl.pathname.startsWith('/signup')

        const isPublicRoute =
            isAuthRoute || 
            pathname.startsWith('/auth');

        if (!user && !isPublicRoute) {
            const loginUrl = request.nextUrl.clone();
            loginUrl.pathname = '/login';
            return NextResponse.redirect(loginUrl);
        }

        if (user && isPublicRoute) {
            const dashboardUrl = request.nextUrl.clone();
            dashboardUrl.pathname = '/dashboard';
            return NextResponse.redirect(dashboardUrl);
        }

        return supabaseResponse;
}

export const config = {
    matcher: [
        '/',
        '/dashboard/:path*',
        '/login',
        '/signup',
        '/auth/:path',
    ],
}