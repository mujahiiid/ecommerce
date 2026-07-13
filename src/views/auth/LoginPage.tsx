"use client";

import { loginReturnPath } from '../../features/auth/redirect';
import { Suspense } from 'react'
import FormInput from '../../components/shared/FormInput'
import { useFormik } from 'formik'
import Button from '../../components/shared/Button'
import Heading from '../../components/shared/Heading'
import { useLogin } from '../../features/auth/hooks/useLogin'
import Container from '../../components/shared/Container'
import { loginSchema } from '../../features/auth/schemas/loginSchema'
import { useSearchParams } from 'next/navigation'

type LoginFormValues = {
    email: string;
    password: string;
};

function LoginContent() {
    const searchParams = useSearchParams();
    const fromParam = searchParams?.get('from');
    const redirectTo = loginReturnPath(fromParam ?? null);
    const loginMutation = useLogin(redirectTo);

    const formik = useFormik<LoginFormValues>({
        initialValues: {
            email: "demo@forme.example",
            password: "Ahmed@12345",
        },
        validationSchema:loginSchema,
        onSubmit: (values) => {
            loginMutation.mutate(values);
        },
    })

    return (
        <Container>
            <div className='flex justify-center items-center bg-[var(--app-bg)] min-h-[calc(100svh-140px)]'>
                <form onSubmit={formik.handleSubmit} className='w-full max-w-md bg-[var(--app-surface)] border border-[var(--app-border)] p-8 rounded-sm space-y-5'>
                    <Heading level="h1" className='mb-6'>
                        Log in to your account
                    </Heading>
                    {/* Email */}
                    <FormInput
                        id="email"
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="you@example.com"
                        formik={formik}

                    />
                    {/* Password */}
                    <FormInput
                        id="password"
                        name="password"
                        type="password"
                        label="Password"
                        placeholder="••••••••"
                        formik={formik}
                    />
                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        isLoading={loginMutation.isPending}
                        disabled={loginMutation.isPending}
                    >
                        Login
                    </Button>
                </form>
            </div>
        </Container>

    )
}

export default function Login() {
    return (
        <Suspense>
            <LoginContent />
        </Suspense>
    )
}
