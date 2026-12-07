'use client'

import { useActionState } from "react"
import { updatePasswordAction } from "../auth/reset-action"

const initialState = {
    error: undefined,
    success: undefined,
}

export default function updatePasswordPage() {
    const [ state, formAction, isPending ] = useActionState(updatePasswordAction, initialState );

    return (
        <div>
            <form action={formAction}>
                <h2>Nueva Contraseña</h2>
                {state.error && <p>{state.error}</p> }
                <div>
                    <label htmlFor="password">Ingresa tu nueva contraseña</label>
                    <input type="password" name="password" id="password" minLength={6} required />
                </div>
                {state.success && <p>{state.success}</p>}
                <button type="submit" disabled={isPending}>
                    {isPending ? 'Actualizando...' : 'Actualizar Contraseña'}
                </button>
            </form>
        </div>
    )
}