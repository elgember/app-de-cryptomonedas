import { NextResponse } from 'next/server';
import { createClient } from '../../../src/lib/supabase/server';

export async function Get(request: Request) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    const nextUrl = searchParams.get('nextUrl') ?? '/';

    if (code) {
        const supabase = await createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (!error) {
            return NextResponse.redirect(`${origin}${nextUrl}`);
        }
    }
    return NextResponse.redirect(`${origin}${nextUrl}`);
}