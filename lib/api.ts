import { env } from "@/config/env";
import { refreshAccessToken } from "@/services/auth-service";
import axios from "axios";

export const api = axios.create({
    baseURL: env.API_URL,
    withCredentials: true,
});
api.interceptors.request.use(
    async (config) => {
        let token: string | undefined;

        if (typeof window !== 'undefined') {
            // 🌐 Browser Client Side
            const match = document.cookie.match(new RegExp('(^| )(token|accessToken)=([^;]+)'));
            token = match ? match[3] : undefined;
        } else {
            // 🖥️ Next.js Server Side
            try {
                const { cookies } = await import('next/headers');
                const cookieStore = await cookies();
                token = cookieStore.get('token')?.value || cookieStore.get('accessToken')?.value;
            } catch (e) {
                // Di luar konteks request Next.js server
            }
        }

        if (token && !config.headers.Authorization) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);
api.interceptors.response.use(
    (response) => response, // Jika request sukses (200 OK), langsung teruskan
    async (error) => {
        const originalRequest = error.config;
        // Jika Backend merespons 401 Unauthorized DAN request belum pernah di-retry
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true; // Tandai agar tidak infinite loop
            try {
                let refreshToken: string | undefined;
                if (typeof window !== 'undefined') {
                    const match = document.cookie.match(new RegExp('(^| )refreshToken=([^;]+)'));
                    refreshToken = match ? match[2] : undefined;
                }

                if (!refreshToken) {
                    if (typeof window !== 'undefined') {
                        window.location.href = '/login';
                    }
                    return Promise.reject(error);
                }

                // 1. Panggil API Refresh Token ke Backend
                const res = await refreshAccessToken(refreshToken);
                const newAccessToken = res.accessToken;
                // 2. Pasang Access Token baru ke Header Request yang sempat gagal tadi
                originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
                // 3. Jalankan ulang (Retry) request awal user yang sempat gagal!
                return api(originalRequest);
            } catch (refreshError) {
                // Jika Refresh Token JUGA expired (sudah > 7 hari) -> Paksa Logout & Redirect ke /login
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
)