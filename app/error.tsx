// app/error.tsx
'use client';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-2xl font-bold text-red-500 mb-2">Gagal Memuat Data</h2>
            <p className="text-sm text-zinc-400 mb-6">{error.message || 'Terjadi kesalahan pada koneksi server backend.'}</p>
            <button
                onClick={() => reset()}
                className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-full text-xs transition-all"
            >
                Coba Lagi
            </button>
        </div>
    );
}