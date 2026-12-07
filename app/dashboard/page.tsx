import { redirect } from 'next/navigation';
import { createClient } from '../../src/lib/supabase/server';
import { logoutAction } from '../login/action';

export default async function DashboardPage() {
    const supabase = await createClient();

    //autenticacion del token con el servidor
    const { data: { user } } = await supabase.auth.getUser();

    if ( !user ) {
        redirect('/dashboard');
    }  

    //Consultar datos del usuario
    const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single();

    // Renderizar la página del dashboard con los datos del usuario
    return (
        <div>
            <h1>Bienvenido, {profile?.full_name || user.email}</h1>
            <p>
                {`Usuario: ${user.email}`}
            </p>
            <form action={logoutAction}>
                <button type="submit">Cerrar sesión</button>
            </form>
        </div>
    )
}