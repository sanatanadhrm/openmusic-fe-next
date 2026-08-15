'use client';

import Link from "next/link";
import { useLogin } from "@/hooks/use-login";

export default function LoginPage() {
  const { form, onSubmit, showPassword, setShowPassword, isLoading } = useLogin();

  return (
    <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-violet-950/20">
      <div className="text-center space-y-2 mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Selamat Datang Kembali
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400">
          Masuk ke akun OpenMusic Anda untuk melanjutkan
        </p>
      </div>

      {form.formState.errors.root?.message && (
        <div className="mb-6 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400 text-center font-medium">
          {form.formState.errors.root.message}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        {/* Input Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-semibold text-zinc-300">
            Username
          </label>
          <div className="relative">
            <input
              id="username"
              placeholder="masukkan username"
              {...form.register("username")}
              required
              className="w-full bg-zinc-950/70 border border-zinc-800 rounded-xl py-2.5 px-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
            />
          </div>
        </div>

        {/* Input Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="block text-xs font-semibold text-zinc-300">
              Kata Sandi
            </label>
            <Link
              href="#"
              className="text-xs text-violet-400 hover:text-violet-300 transition-colors"
            >
              Lupa kata sandi?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...form.register("password")}
              required
              className="w-full bg-zinc-950/70 border border-zinc-800 rounded-xl py-2.5 pl-4 pr-10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a9.04 9.04 0 012.122-.363c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-semibold rounded-xl shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Memproses...</span>
              </>
            ) : (
              <span>Masuk ke OpenMusic</span>
            )}
          </button>
        </div>
      </form>

      {/* Footer Link */}
      <div className="mt-6 pt-6 border-t border-zinc-800 text-center text-xs text-zinc-400">
        Belum punya akun?{" "}
        <Link
          href="/register"
          className="font-semibold text-violet-400 hover:text-violet-300 transition-colors"
        >
          Daftar di sini
        </Link>
      </div>
    </div>
  );
}
