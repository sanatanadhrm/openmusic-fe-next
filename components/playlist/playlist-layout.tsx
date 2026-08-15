'use client';

import { usePlaylists } from '@/hooks/use-playlist';
import { GetPlaylists } from '@/types/playlist';
import React, { useState } from 'react';
import Link from 'next/link';
import PlaylistCard from './playlist-card';

// Re-export interfaces to satisfy requirement & compatibility
export interface Playlist {
    id: string;
    name: string;
    username: string;
}

export interface SongInPlaylist {
    id: string;
    title: string;
    performer: string;
}

// Initial Mock Data
const INITIAL_PLAYLISTS: Playlist[] = [
    {
        id: 'playlist-1',
        name: 'Indie Pop Favorites',
        username: 'alex_music',
    },
    {
        id: 'playlist-2',
        name: 'Chill Night Vibes',
        username: 'alex_music',
    },
    {
        id: 'playlist-3',
        name: 'Rock & Alternative Classics',
        username: 'alex_music',
    },
];

const INITIAL_SONGS_MAP: Record<string, SongInPlaylist[]> = {
    'playlist-1': [
        { id: 'song-101', title: 'Matahari Tenggelam', performer: 'Hindia' },
        { id: 'song-102', title: 'Evaluasi', performer: 'Hindia' },
        { id: 'song-103', title: 'Untungnya, Hidup Harus Tetap Berjalan', performer: 'Bernadya' },
        { id: 'song-104', title: 'Sialan', performer: 'Juicy Luicy' },
    ],
    'playlist-2': [
        { id: 'song-201', title: 'Secukupnya', performer: 'Hindia' },
        { id: 'song-202', title: 'Asmalibrasi', performer: 'Soegi Bornean' },
        { id: 'song-203', title: 'Bertaut', performer: 'Nadin Amizah' },
    ],
    'playlist-3': [
        { id: 'song-301', title: 'Kangen', performer: 'Dewa 19' },
        { id: 'song-302', title: 'Dan...', performer: 'Sheila On 7' },
        { id: 'song-303', title: 'Berdua Bersama', performer: 'Jaz' },
        { id: 'song-304', title: 'Melukis Senja', performer: 'Budi Doremi' },
    ],
};
interface Props {
    playlists: GetPlaylists
}
export default function PlaylistsLayout({ playlists }: { playlists: GetPlaylists }) {

    // Modal state for Creating a new playlist
    const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
    const [newPlaylistName, setNewPlaylistName] = useState<string>('');
    const [newPlaylistUsername, setNewPlaylistUsername] = useState<string>('alex_music');

    // Handlers
    const handleCreatePlaylist = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPlaylistName.trim()) return;

        const newId = `playlist-${Date.now()}`;
        const newPlaylist: Playlist = {
            id: newId,
            name: newPlaylistName.trim(),
            username: newPlaylistUsername.trim() || 'alex_music',
        };

        // setSongsMap((prev) => ({ ...prev, [newId]: [] }));

        setNewPlaylistName('');
        setIsAddModalOpen(false);
    };

    const handleDeletePlaylist = (playlistId: string, playlistName: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus playlist "${playlistName}"?`)) {
            // setSongsMap((prev) => {
            //     const updated = { ...prev };
            //     delete updated[playlistId];
            //     return updated;
            // });
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-6 md:p-10 font-sans selection:bg-violet-500 selection:text-white">
            {/* Background Decorative Gradients */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-900/20 rounded-full blur-3xl opacity-60" />
                <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl opacity-50" />
                <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-zinc-900/40 rounded-full blur-3xl opacity-60" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-zinc-800/80">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                                Playlist Saya
                            </h1>
                        </div>
                        <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-xl">
                            Kelola koleksi musik favorit Anda, dengarkan lagu impian, dan buat playlist baru dengan mudah.
                        </p>
                    </div>

                    {/* Glow Button: Buat Playlist Baru */}
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="group relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-violet-600 hover:bg-violet-500 transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_25px_rgba(124,58,237,0.6)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-violet-400/30"
                    >
                        <svg className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Buat Playlist Baru</span>
                    </button>
                </header>

                {/* Grid Card Playlist */}
                {!playlists || playlists.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-md">
                        <div className="p-4 rounded-full bg-zinc-800/60 text-zinc-500 mb-4">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-zinc-200">Belum Ada Playlist</h3>
                        <p className="text-sm text-zinc-400 mt-1 max-w-md">
                            Anda belum memiliki playlist. Klik tombol "Buat Playlist Baru" untuk membuat koleksi musik pertama Anda.
                        </p>
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="mt-5 px-4 py-2 text-sm font-medium text-violet-400 hover:text-violet-300 bg-violet-950/40 hover:bg-violet-900/40 border border-violet-800/50 rounded-lg transition-colors cursor-pointer"
                        >
                            + Tambah Playlist Sekarang
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {playlists.map((playlist) =>
                            <PlaylistCard key={playlist.id} playlist={playlist} handleDeletePlaylist={handleDeletePlaylist} />
                        )}
                    </div>
                )}
            </div>

            {/* MODAL 1: Detail Lagu Dalam Playlist */}
            {/* {activePlaylist && (
                <ModalPlaylistSong onClose={() => setSelectedPlaylistId(null)} activePlaylist={activePlaylist} />
            )} */}

            {/* MODAL 2: Buat Playlist Baru */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
                    <div
                        className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <form onSubmit={handleCreatePlaylist}>
                            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    <span className="p-1.5 rounded-lg bg-violet-600/20 text-violet-400">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </span>
                                    Buat Playlist Baru
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="p-1.5 text-zinc-400 hover:text-white bg-zinc-800/50 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                                        Nama Playlist
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Contoh: Workout Energy 2026"
                                        value={newPlaylistName}
                                        onChange={(e) => setNewPlaylistName(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                                        Username Pemilik
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newPlaylistUsername}
                                        onChange={(e) => setNewPlaylistUsername(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors text-sm"
                                    />
                                </div>
                            </div>

                            <div className="p-4 border-t border-zinc-800 bg-zinc-950/50 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-all shadow-md shadow-violet-900/40 cursor-pointer"
                                >
                                    Simpan Playlist
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
