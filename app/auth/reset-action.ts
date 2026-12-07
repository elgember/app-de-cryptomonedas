import { redirect } from 'next/navigation';
import { createClient } from '../../src/lib/supabase/server';
import { headers } from 'next/headers';

export type ActionState = {
    error?: string;
    success?: string;
}

export async function sentResetPasswordEmailAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createClient();

    const email = formData.get('email') as string;

    const headersList = await headers();
    const origin = headersList.get('origin');

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/auth/callback?next=/update-password`,
    });

    if ( error ) {
        return { error: error.message };
    }
    return { success: 'Se ha enviado un correo electronico para restablecer la contraseña.'}
}

//actualizar la contraseña del usuario
export async function updatePasswordAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createClient();

    const password = formData.get('password') as string;
    
    const { error } = await supabase.auth.updateUser({
        password: password,
    });

    if ( error ) {
        return { error: error.message };
    }
    redirect('/login?reset=success');
} 