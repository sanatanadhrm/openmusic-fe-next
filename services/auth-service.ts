import { api } from "@/lib/api";
import { ILoginResponse } from "@/types/auth";
import { LoginForm } from "@/schema/login-schema";

export const login = async (data: LoginForm): Promise<ILoginResponse> => {
    const res = await api.post('/auth/sign-in', data);
    return res.data.data;
}

export const refreshAccessToken = async (refreshToken?: string): Promise<ILoginResponse> => {
    const res = await api.put('/auth/refresh', { refreshToken }, { withCredentials: true });
    return res.data.data;
}

export const logout = async (refreshToken: string): Promise<void> => {
    const res = await api.delete('/auth/sign-out', {
        data: { refreshToken: refreshToken },
        withCredentials: true
    });
    return res.data;
}