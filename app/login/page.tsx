import { LoginForm } from '../login/login-form'

interface LoginPageProps {
    searchParams: Promise<{ registered?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
    const { registered } = await searchParams;
    const isRegistered = registered === 'true';

    return (
        <main>
            <LoginForm isRegistered={isRegistered} />
        </main>
    )
}