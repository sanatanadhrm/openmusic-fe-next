import { useForm } from "react-hook-form";
import { loginSchema, LoginForm } from "@/schema/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAction } from "@/action/auth-action";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserLogin } from "@/redux/slices/user-login-slice";
import { redirect } from "next/navigation";

export const useLogin = () => {
    const dispatch = useDispatch()
    const [showPassword, setShowPassword] = useState(false)
    const form = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    const onSubmit = form.handleSubmit(async (data) => {
        const result = await loginAction(data);
        if (!result?.success) {
            // 🟢 3. Masukkan error ke root form agar muncul di UI Box merah!
            form.setError("root", {
                message: result?.message || "Login gagal, silakan coba lagi.",
            });
        } else {
            dispatch(setUserLogin({
                username: data.username,
                isLogin: true,
            }))
            redirect('/playlists')
        }

    })
    return {
        form,
        onSubmit,
        showPassword,
        setShowPassword,
        isLoading: form.formState.isSubmitting, // 🟢 2. Return status loading bawaan React Hook Form

    };
}