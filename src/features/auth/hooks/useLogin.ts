import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../contexts/AuthContext';
import { loginApi } from '../api/authApi';
import { useToast } from '../../../components/shared/Toast';
import {LoginResponse } from '../types/auth';

type ApiError = {
    response?: {
        data?: {
            message?: string;
        };
    };
};




export function useLogin(redirectTo: string = '/') {
    const { login } = useAuth();
    const router = useRouter();
    const { showToast } = useToast();

    const loginMutation = useMutation<LoginResponse, ApiError, { email: string; password: string }>({
        mutationFn: loginApi,
        onSuccess: (res: LoginResponse) => {

            const token = res.data?.accessToken;
            const user = res.data?.user;
            if (token && user) {
                login(token, user);
            }
            showToast('Logged in successfully', 'success');
            router.push(redirectTo);

        },
        onError: (error) => {
            const message = error?.response?.data?.message || 'Login failed';
            showToast(message, 'error');
        },

    })

    return loginMutation;

}

