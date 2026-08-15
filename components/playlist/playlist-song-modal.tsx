import { usePlaylistSong } from "@/hooks/use-playlist-song";
import { Playlist, SongInPlaylist } from "@/types/playlist";

interface Props {
    onClose: () => void;
    activePlaylist: Playlist;
}

export const ModalPlaylistSong = ({ onClose, activePlaylist }: Props) => {
    const {
        songs,
        isLoading,
        page,
        setPage,
        limit,
        handleDeleteSongInPlaylist
    } = usePlaylistSong(activePlaylist.id);

    const songList = songs?.data || [];
    const pagination = songs?.pagination;
    const total = pagination?.total || songList.length;
    const totalPages = pagination?.totalPages || Math.ceil(total / limit) || 1;
    const hasNextPage = pagination?.hasNextPage ?? (page < totalPages);
    const hasPrevPage = pagination?.hasPrevPage ?? (page > 1);

    const startIndex = (page - 1) * limit;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Modal */}
                <div className="p-6 border-b border-zinc-800 flex items-start justify-between bg-zinc-900/90">
                    <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-400">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{activePlaylist.name}</h3>
                            <p className="text-xs text-zinc-400 mt-0.5">
                                Dibuat oleh <span className="text-violet-400 font-medium">@{activePlaylist.username}</span> • {total} Lagu
                            </p>
                        </div>
                    </div>

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="p-2 text-zinc-400 hover:text-white bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* List Songs Content */}
                <div className="p-6 overflow-y-auto space-y-3 flex-1">
                    {isLoading ? (
                        <div className="py-12 flex flex-col items-center justify-center space-y-3">
                            <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                            <p className="text-xs text-zinc-400">Memuat daftar lagu...</p>
                        </div>
                    ) : songList.length === 0 ? (
                        <div className="py-12 text-center text-zinc-500">
                            <svg className="w-12 h-12 mx-auto mb-3 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                            </svg>
                            <p className="text-sm font-medium text-zinc-400">Tidak ada lagu dalam playlist ini.</p>
                        </div>
                    ) : (
                        songList.map((song: SongInPlaylist, index: number) => (
                            <div
                                key={song.id}
                                className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/80 hover:border-violet-500/40 hover:bg-zinc-800/40 transition-all duration-200 group"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    {/* Nomor Urut Berkelanjutan sesuai Halaman */}
                                    <span className="w-6 text-center font-mono text-xs font-semibold text-zinc-500 group-hover:text-violet-400 transition-colors">
                                        {String(startIndex + index + 1).padStart(2, '0')}
                                    </span>

                                    {/* Music Icon */}
                                    <div className="p-2 rounded-lg bg-zinc-900 text-zinc-400 group-hover:text-violet-400 group-hover:bg-violet-950/40 transition-colors">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                                        </svg>
                                    </div>

                                    {/* Title & Performer */}
                                    <div className="truncate">
                                        <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-violet-300 transition-colors truncate">
                                            {song.title}
                                        </h4>
                                        <p className="text-xs text-zinc-400 truncate mt-0.5">{song.performer}</p>
                                    </div>
                                </div>

                                {/* Tombol Hapus Lagu dari Playlist */}
                                <button
                                    onClick={() => handleDeleteSongInPlaylist(song.id)}
                                    className="p-2 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 transition-colors ml-3 cursor-pointer shrink-0"
                                    title="Hapus Lagu dari Playlist"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer Modal & Pagination Bar */}
                <div className="p-4 border-t border-zinc-800 bg-zinc-900/95 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Ringkasan Pagination */}
                    <div className="text-xs text-zinc-400">
                        {total > 0 ? (
                            <span>
                                Menampilkan <strong className="text-zinc-200">{Math.min(startIndex + 1, total)}</strong> - <strong className="text-zinc-200">{Math.min(startIndex + songList.length, total)}</strong> dari <strong className="text-violet-400">{total}</strong> lagu
                            </span>
                        ) : (
                            <span>0 lagu</span>
                        )}
                    </div>

                    {/* Tombol Navigasi Pagination */}
                    <div className="flex items-center gap-2">
                        {/* Tombol Previous */}
                        <button
                            disabled={!hasPrevPage || page <= 1 || isLoading}
                            onClick={() => setPage((p) => Math.max(p - 1, 1))}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                            <span>Sebelumnya</span>
                        </button>

                        {/* Indikator Nomor Halaman */}
                        <div className="flex items-center gap-1 px-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <button
                                    key={pageNum}
                                    onClick={() => setPage(pageNum)}
                                    className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all cursor-pointer ${pageNum === page
                                            ? "bg-violet-600 text-white shadow-md shadow-violet-900/40"
                                            : "bg-zinc-800/60 text-zinc-400 hover:text-white hover:bg-zinc-800"
                                        }`}
                                >
                                    {pageNum}
                                </button>
                            ))}
                        </div>

                        {/* Tombol Next */}
                        <button
                            disabled={!hasNextPage || page >= totalPages || isLoading}
                            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                            <span>Selanjutnya</span>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Tombol Tutup */}
                        <button
                            onClick={onClose}
                            className="ml-2 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700/50 rounded-lg transition-colors cursor-pointer"
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};