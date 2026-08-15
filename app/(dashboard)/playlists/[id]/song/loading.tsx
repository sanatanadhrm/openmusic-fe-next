// app/(dashboard)/playlists/[id]/song/loading.tsx

export default function PlaylistSongLoading() {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10 font-sans animate-pulse">
            <div className="max-w-4xl mx-auto space-y-6">

                {/* Skeleton Header */}
                <div className="h-8 w-64 bg-zinc-800 rounded-lg" />
                <div className="h-4 w-40 bg-zinc-800/60 rounded" />

                {/* Skeleton Baris-Baris Lagu */}
                <div className="space-y-3 pt-6">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-16 w-full bg-zinc-900 rounded-xl border border-zinc-800" />
                    ))}
                </div>

            </div>
        </div>
    );
}