'use client'

import { useActionState } from "react";
import { type SignUpState, signUpAction } from './actions'
import Link from "next/link";

const initialState: SignUpState = {};

export default function SignUpPage() {
    const [state, formAction, isPending] = useActionState(
        signUpAction,
        initialState
    );

    return (
        <main>
            <div>
                <div>
                    <h1>Crear cuenta</h1>
                </div>
            {/* formulario para iniciar sesion */}
            <form action={formAction}>
                {state.error && (
                    <div role="alert">
                        {state.error}
                    </div>
                )
                }
                <div>
                    <label htmlFor="name">Nombre Completo</label>
                    <input type="text" name="name" id="name" required />
                </div>
                <div>
                    <label htmlFor="email">Correo electronico</label>
                    <input type="email" name="email" id="email" required />
                </div>
                <div>
                    <label htmlFor="password">Contraseña</label>
                    <input type="password" name="password" id="password" required />
                </div>
                <button type="submit" disabled={isPending}>
                    {isPending ? 'Creando cuenta...' : 'Crear cuenta' }
                </button>
            </form>
            <p>
                ¿Ya tienes cuenta?
                <Link href='/login'>
                    Iniciar sesion aqui
                </Link>
            </p>
            </div>
        </main>
    )
}