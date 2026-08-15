import PlaylistSongLayout from "@/components/playlist/playlist-song-layout";
import { getSongInPlaylist } from "@/services/playlist-service";
import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; limit?: string }>;
}

export default async function PlaylistSongPage({ params, searchParams }: PageProps) {
  const { id: playlistId } = await params;
  const sParams = await searchParams;
  const page = Number(sParams.page) || 1;
  const limit = Number(sParams.limit) || 5;

  let rawData: any;
  try {
    rawData = await getSongInPlaylist(playlistId, { page, limit });
  } catch (error) {
    console.error("Gagal mengambil lagu playlist pada Server Side Rendering:", error);
    redirect("/login");
  }

  // Safe extraction of songs array and pagination metadata
  const songs = rawData?.data?.songs || rawData?.data || rawData?.songs || (Array.isArray(rawData) ? rawData : []);
  const pagination = rawData?.meta || rawData?.pagination || {
    page,
    limit,
    total: Array.isArray(songs) ? songs.length : 0,
    totalPages: Math.ceil((Array.isArray(songs) ? songs.length : 0) / limit) || 1,
    hasNextPage: false,
    hasPrevPage: page > 1,
  };

  return (
    <PlaylistSongLayout
      playlistId={playlistId}
      songs={Array.isArray(songs) ? songs : []}
      pagination={pagination}
      currentPage={page}
      limit={limit}
    />
  );
}
