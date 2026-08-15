'use client';

import React from 'react';
import Link from 'next/link';
import { SongInPlaylist } from '@/types/playlist';
import { PaginationMeta } from '@/types/pagination';

interface Props {
  playlistId: string;
  songs: SongInPlaylist[];
  pagination: PaginationMeta;
  currentPage: number;
  limit: number;
}

export default function PlaylistSongLayout({
  playlistId,
  songs,
  pagination,
  currentPage,
  limit,
}: Props) {
  const total = pagination.total || songs.length;
  const totalPages = pagination.totalPages || Math.ceil(total / limit) || 1;
  const startIndex = (currentPage - 1) * limit;

  const handleDeleteSong = (songId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus lagu ini dari playlist?")) {
      // Logic untuk hapus lagu dari playlist
      console.log("Delete song:", songId);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-6 md:p-10 font-sans selection:bg-violet-500 selection:text-white">
      {/* Background Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-900/20 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        {/* Navigation & Header */}
        <div>
          <Link
            href="/playlists"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-violet-400 mb-4 transition-colors group"
          >
            <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Kembali ke Playlist Saya</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
            <div className="flex items-center gap-3.5">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-800 text-white shadow-lg shadow-violet-950/40">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Lagu dalam Playlist
                </h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Playlist ID: <span className="text-violet-400 font-mono">{playlistId}</span> • Total {total} Lagu
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Songs List */}
        <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800/80 p-6 backdrop-blur-md shadow-xl space-y-3">
          {songs.length === 0 ? (
            <div className="py-16 text-center text-zinc-500">
              <svg className="w-14 h-14 mx-auto mb-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
              </svg>
              <p className="text-base font-semibold text-zinc-300">Tidak ada lagu dalam playlist ini</p>
              <p className="text-xs text-zinc-500 mt-1">Tambahkan lagu favorit Anda ke playlist ini.</p>
            </div>
          ) : (
            songs.map((song, index) => (
              <div
                key={song.id || index}
                className="flex items-center justify-between p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80 hover:border-violet-500/40 hover:bg-zinc-800/40 transition-all duration-200 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Item Index */}
                  <span className="w-7 text-center font-mono text-xs font-semibold text-zinc-500 group-hover:text-violet-400 transition-colors">
                    {String(startIndex + index + 1).padStart(2, '0')}
                  </span>

                  {/* Music Icon */}
                  <div className="p-2.5 rounded-xl bg-zinc-900 text-zinc-400 group-hover:text-violet-400 group-hover:bg-violet-950/40 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-2" />
                    </svg>
                  </div>

                  {/* Title & Performer */}
                  <div className="truncate">
                    <h4 className="text-sm font-bold text-zinc-100 group-hover:text-violet-300 transition-colors truncate">
                      {song.title}
                    </h4>
                    <p className="text-xs text-zinc-400 truncate mt-0.5">{song.performer}</p>
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDeleteSong(song.id)}
                  className="p-2 rounded-xl text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 border border-transparent hover:border-rose-900/40 transition-all ml-3 cursor-pointer shrink-0"
                  title="Hapus Lagu dari Playlist"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}

          {/* SSR Pagination Controls */}
          {total > 0 && (
            <div className="mt-6 pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-zinc-400">
                Menampilkan <strong className="text-zinc-200">{Math.min(startIndex + 1, total)}</strong> - <strong className="text-zinc-200">{Math.min(startIndex + songs.length, total)}</strong> dari <strong className="text-violet-400">{total}</strong> lagu
              </div>

              <div className="flex items-center gap-2">
                {/* Prev Link */}
                {pagination.hasPrevPage || currentPage > 1 ? (
                  <Link
                    href={`/playlists/${playlistId}/song?page=${currentPage - 1}&limit=${limit}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Sebelumnya</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-600 bg-zinc-800/40 opacity-50 cursor-not-allowed">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Sebelumnya</span>
                  </span>
                )}

                {/* Page Number Pills */}
                <div className="flex items-center gap-1 px-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <Link
                      key={pageNum}
                      href={`/playlists/${playlistId}/song?page=${pageNum}&limit=${limit}`}
                      className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-semibold transition-all ${pageNum === currentPage
                          ? "bg-violet-600 text-white shadow-md shadow-violet-900/40"
                          : "bg-zinc-800/60 text-zinc-400 hover:text-white hover:bg-zinc-800"
                        }`}
                    >
                      {pageNum}
                    </Link>
                  ))}
                </div>

                {/* Next Link */}
                {pagination.hasNextPage || currentPage < totalPages ? (
                  <Link
                    href={`/playlists/${playlistId}/song?page=${currentPage + 1}&limit=${limit}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition-colors"
                  >
                    <span>Selanjutnya</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-600 bg-zinc-800/40 opacity-50 cursor-not-allowed">
                    <span>Selanjutnya</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
