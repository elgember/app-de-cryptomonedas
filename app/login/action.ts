'use server'

import { revalidatePath } from "next/cache";
import { createClient } from "../../src/lib/supabase/server";
import { redirect } from "next/navigation";

// Estado de la acción de inicio de sesión
export type LoginState = {
    error?: string;
}

export async function loginAction(prevState: LoginState, formDate: FormData ): Promise<LoginState> {
    const supabase = await createClient();

    const email = (formDate.get('email') as string)?.trim();
    const password = formDate.get('password') as string;

    if (!email || !password) {
        return { error: 'Ingresa tu correo y contraseña.'};
    }

    // Iniciar sesión con Supabase
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        return { error: 'correo o contraseña incorrectos.'};
    }

    revalidatePath('/', 'layout');
    redirect('/dashboard');
}

// Cerrar sesión del usuario
export async function logoutAction() {
    const supabase = await createClient();

    await supabase.auth.signOut();
    
    revalidatePath('/', 'layout');
    redirect('/login');
}