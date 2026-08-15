import Link from "next/link";
import { Playlist } from "@/types/playlist";

interface PlaylistCardProps {
    playlist: Playlist;
    handleDeletePlaylist: (id: string, name: string) => void;
}
export default function PlaylistCard({ playlist, handleDeletePlaylist }: PlaylistCardProps) {
    return (
        <div
            className="group relative flex flex-col justify-between rounded-2xl bg-zinc-900/80 border border-zinc-800/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/30 hover:-translate-y-1"
        >
            <div>
                {/* Top Thumbnail & Badge */}
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center text-white shadow-md shadow-violet-900/40 group-hover:scale-105 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                        </svg>
                    </div>


                </div>

                {/* Playlist Info */}
                <h2 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors line-clamp-1">
                    {playlist.name}
                </h2>

                <div className="mt-2 flex items-center gap-2 text-xs text-zinc-400">
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-800/50 border border-zinc-700/40 text-zinc-300">
                        <svg className="w-3.5 h-3.5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>@{playlist.username}</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center gap-3">
                {/* Link Ke Halaman SSR Song */}
                <Link
                    href={`/playlists/${playlist.id}/song`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-violet-300 bg-violet-950/50 hover:bg-violet-600 hover:text-white border border-violet-700/40 hover:border-violet-500 transition-all duration-200 shadow-sm cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>Lihat Lagu</span>
                </Link>

                {/* Tombol Hapus Playlist */}
                <button
                    onClick={() => handleDeletePlaylist(playlist.id, playlist.name)}
                    className="inline-flex items-center justify-center p-2 rounded-xl text-zinc-400 hover:text-rose-400 bg-zinc-800/40 hover:bg-rose-950/40 border border-zinc-800 hover:border-rose-800/60 transition-all duration-200 cursor-pointer"
                    title="Hapus Playlist"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        </div>
    )
}