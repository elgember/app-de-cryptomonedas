'use client'

import { useActionState } from "react"
import { loginAction, type LoginState } from "./action"
import Link from "next/link";

interface LoginFormProps {
    isRegistered?: boolean
}

const initialState: LoginState = {};

export function LoginForm ({ isRegistered = false }: LoginFormProps) {

    const [state, formAction, isPending] = useActionState(
        loginAction,
        initialState
    ) 

    return (
    <div>
        <div>
            <h1>Iniciar Sesion</h1>
            <p>Ingresa tu correo y contraseña</p>
        </div>
        {isRegistered && !state.error && (
            <div role="status">
                <p>Cuenta creada con exito</p>
            </div>
        )}
        <form action={formAction}>
            {state.error && (
                <div>
                    {state.error}
                </div>
            )}
            <div>
                <label htmlFor="email">Correo electrónico</label>
                <input type="email" id="email" name="email" required placeholder="ejemplo@gmail.com" />
            </div>
            <div>
                <label htmlFor="password">Contraseña</label>
                <input type="password" id="password" name="password" required placeholder="********" />
            </div>
            <button type="submit" disabled={isPending}>
                {isPending ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
        </form>
        <p>
            ¿no tienes cuenta?
            <Link href='/signup'>Regístrate</Link>
        </p>
    </div>
    )
}