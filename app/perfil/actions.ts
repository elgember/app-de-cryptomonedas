'use server'

import { revalidatePath } from 'next/cache';
import { createClient } from '../../src/lib/supabase/server';

export async function updateProfileAction(formData: FormData) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('No autorizado');
    }

    const fullName = formData.get('fullName') as string;

    const { error } = await supabase 
        .from('profile')
        .update({
            full_name: fullName,
            update_at: new Date().toISOString()
        })
        .eq('id', user.id);

        if (error) {
            return { success: false, message: error.message };
        }

        revalidatePath('/perfil');
        return { success: true, message: 'Perfil actualizado con exito'};
}