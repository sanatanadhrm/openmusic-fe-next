"use client";

import { useState } from "react";
import { MOCK_ALBUMS, MOCK_SONGS } from "@/data/mockData";
import { AlbumCard } from "@/components/albums/album-card";
import { SongList } from "@/components/songs/song-list";
import { Pagination } from "@/components/ui/pagination";
import { ListAlbumsResponse } from "@/types/album";
import { ListSongsResponse } from "@/types/song";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAlbums } from "@/services/album-service";
import { getSongs } from "@/services/song-service";
interface Props {
    albumPage: number,
    albumLimit: number,

    songPage: number
    songLimit: number
}
export default function LandingClient({ albumLimit, albumPage, songLimit, songPage }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { data: albums } = useQuery({
        queryKey: ['albums', albumPage],
        queryFn: () => getAlbums({ page: albumPage, limit: albumLimit }),
    });
    const { data: songs } = useQuery({
        queryKey: ['songs', songPage],
        queryFn: () => getSongs({ page: songPage, limit: songLimit }),
    });

    const [activeTab, setActiveTab] = useState<"all" | "albums" | "songs">("all");
    const [searchQuery, setSearchQuery] = useState("");

    const handlePageChange = (page: number, type: "albums" | "songs") => {
        const params = new URLSearchParams(searchParams);
        if (type === "albums") {
            params.set("album_page", page.toString());
            router.push(`/?${params.toString()}`);
        } else {
            params.set("song_page", page.toString());
            router.push(`/?${params.toString()}`);
        }
    }

    // const handleLimitChange = (limit: number, type: "albums" | "songs") => {
    //     const params = new URLSearchParams(searchParams);
    //     if (type === "albums") {
    //         params.set("album_limit", limit.toString());
    //         router.push(`/?${params.toString()}`);
    //     } else {
    //         params.set("song_limit", limit.toString());
    //         router.push(`/?${params.toString()}`);
    //     }
    // }

    const handleSearch = (search: string, type: "albums" | "songs") => {
        const params = new URLSearchParams(searchParams);
        if (type === "albums") {
            params.set("album_search", search);
            router.push(`/?${params.toString()}`);
        } else {
            params.set("song_search", search);
            router.push(`/?${params.toString()}`);
        }
    }


    return (
        <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-violet-600 selection:text-white">
            {/* Background Radial Glow */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl"></div>
                <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl"></div>
            </div>

            {/* Header Navigation */}


            <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
                {/* Hero Section */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-violet-950/40 to-zinc-900 border border-zinc-800 p-8 sm:p-12 shadow-2xl">
                    <div className="relative z-10 max-w-2xl space-y-4">
                        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300 bg-violet-900/40 rounded-full border border-violet-700/30">
                            Katalog Musik Masa Kini
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                            Temukan Album & Lagu Favoritmu
                        </h1>
                        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                            Jelajahi koleksi album eksklusif dan deretan lagu populer dengan antarmuka yang modern, cepat, dan mudah dipaginisasi.
                        </p>

                        <div className="pt-2 flex items-center gap-6 text-xs text-zinc-400 font-medium">
                            <div>
                                <span className="text-lg font-bold text-white block">{albums?.pagination.total}+</span>
                                Album Tersedia
                            </div>
                            <div className="w-px h-8 bg-zinc-800"></div>
                            <div>
                                <span className="text-lg font-bold text-white block">{songs?.pagination.total}+</span>
                                Lagu Pilihan
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tab Navigation */}
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div className="flex items-center gap-2">
                        {[
                            { id: "all", label: "Semua Katalog" },
                            { id: "albums", label: `Album (${albums?.pagination.total})` },
                            { id: "songs", label: `Lagu (${songs?.pagination.total})` },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`px-4 py-2 text-xs font-medium rounded-full transition-all ${activeTab === tab.id
                                    ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                                    : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ALBUMS SECTION */}
                {(activeTab === "all" || activeTab === "albums") && (
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-white tracking-tight">Koleksi Album</h2>
                                <p className="text-xs text-zinc-400">Daftar album musik terbaru dan klasik</p>
                            </div>
                        </div>

                        {albums?.data && albums.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {albums.data.map((album) => (
                                        <AlbumCard key={album.id} album={album} />
                                    ))}
                                </div>
                                <Pagination
                                    currentPage={albums.pagination.page}
                                    totalPages={albums.pagination.totalPages}
                                    onPageChange={(page) => handlePageChange(page, "albums")}
                                />
                            </>
                        ) : (
                            <div className="text-center py-10 bg-zinc-900/30 rounded-2xl border border-zinc-800/60 text-zinc-500 text-sm">
                                Tidak ada album yang sesuai dengan pencarian &quot;{searchQuery}&quot;
                            </div>
                        )}
                    </section>
                )}

                {/* SONGS SECTION */}
                {(activeTab === "all" || activeTab === "songs") && (
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-white tracking-tight">Daftar Lagu Popular</h2>
                                <p className="text-xs text-zinc-400">Lagu-lagu pilihan beserta genre dan durasi</p>
                            </div>
                        </div>

                        {songs?.data && songs.data.length > 0 ? (
                            <>
                                <SongList songs={songs.data} />
                                <Pagination
                                    currentPage={songs.pagination.page}
                                    totalPages={songs.pagination.totalPages}
                                    onPageChange={(page) => handlePageChange(page, "songs")}
                                />
                            </>
                        ) : (
                            <div className="text-center py-10 bg-zinc-900/30 rounded-2xl border border-zinc-800/60 text-zinc-500 text-sm">
                                Tidak ada lagu yang sesuai dengan pencarian &quot;{searchQuery}&quot;
                            </div>
                        )}
                    </section>
                )}
            </main>

            {/* Footer */}

        </div>
    );
}
