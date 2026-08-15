// actions/auth-actions.ts
'use server';

import { LoginForm } from "@/schema/login-schema";
import { login, logout } from "@/services/auth-service";
import { cookies } from "next/headers";

export async function loginAction(data: LoginForm) {
    try {
        // 1. Panggil service login (mengembalikan { accessToken, refreshToken })
        const authData = await login(data);
        console.log(authData)
        // 2. Simpan token ke Cookie Server (Aman dari XSS)
        const cookieStore = await cookies();
        cookieStore.set('token', authData.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/'
        });

        if (authData.refreshToken) {
            cookieStore.set('refreshToken', authData.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                path: '/'
            });
        }
        return {
            success: true,
            message: 'Login berhasil!',
            data: authData
        }

    } catch (error: any) {
        return {
            success: false,
            message: error.response?.data?.message || 'Login gagal!'
        };
    }

}

export async function logoutAction() {
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get('refreshToken')?.value;
        if (!refreshToken) {
            return {
                success: false,
                message: 'Logout gagal'
            }
        }
        await logout(refreshToken);
        cookieStore.delete('token');
        cookieStore.delete('refreshToken');
        return {
            success: true,
            message: 'Logout berhasil!'
        }
    } catch (error: any) {
        return {
            success: false,
            message: error.response?.data?.message || 'Logout gagal!'
        }
    }
}