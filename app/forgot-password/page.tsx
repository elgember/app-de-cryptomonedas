'use client'

import { useActionState } from "react"
import { sentResetPasswordEmailAction, ActionState } from "../auth/reset-action";

const initialState: ActionState = {
    error: undefined,
    success: undefined,
}

export default function ForgotPasswordPage() {
    const [state, formAction, isPending ] = useActionState(sentResetPasswordEmailAction, initialState );

    return (
        <div>
            <form action={formAction}>
                <h2>Recuperar Contraseña</h2>
                {state.error && <p>{state.error}</p>}
                {state.success && <p>{state.success}</p>}
                <div>
                    <label htmlFor="email">Correo Electrónico</label>
                    <input type="email" id="email" name="email" required placeholder="usuario@gmail.com" />
                    <button type="submit" disabled={isPending}>
                        {isPending ? 'Enviando...' : 'Enviar correo de recuperacion'}
                    </button>
                </div>
            </form>
        </div>
    )
}