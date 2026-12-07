'use server'

import { redirect } from "next/navigation";
import { createClient } from "../../src/lib/supabase/server";

export type SignUpState = {
    error?: string;
}

export async function signUpAction(prevState: SignUpState, formData: FormData): Promise<SignUpState> {

    const email = (formData.get('email') as string)?.trim();
    const password = formData.get('password') as string;
    const name = (formData.get('name') as string)?.trim();

    if (!email || !password || !name) {
        return { error: 'todos los campos son obligatorios'}
    }

    if (password.length < 6) {
        return { error: 'la contraseña debe tener al menos 6 caracteres'}
    }

    try {
        const supabase = await createClient();

        const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: name
            }
        }
    });

    console.log('SIGNUP RESULT', {
        userId: data.user?.id,
        identitiesCount: data.user?.identities?.length,
        error: error?.message,
    });

        if (error) {
            return { error: error.message };
        }

        await supabase.auth.signOut();

    } catch (err) {
        console.error('Error en signUpAction', err);
        return { error: 'No se puede conectar con el servidor de autentificacion.' };
    }
    redirect('/login?registered=true');
}