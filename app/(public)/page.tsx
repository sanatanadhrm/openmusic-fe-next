import { getAlbums } from "@/services/album-service";
import { getSongs } from "@/services/song-service";
import LandingClient from "@/components/landing/landing-client";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

// 🟢 1. TAMBAHKAN BARIS INI UNTUK MENGAKTIFKAN ISR (Revalidate per 60 detik)!
export const revalidate = 60;

interface PageProps {
  searchParams: Promise<{
    album_page?: string;
    song_page?: string;
    song_limit?: string;
  }>;
}

export default async function LandingPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const albumPage = Number(params.album_page) || 1;
  const songPage = Number(params.song_page) || 1;
  const albumLimit = 10;
  const songLimit = Number(params.song_limit) || 10;
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ['albums', albumPage],
      queryFn: () => getAlbums({ page: albumPage, limit: albumLimit }),
    }),
    queryClient.prefetchQuery({
      queryKey: ['songs', songPage],
      queryFn: () => getSongs({ page: songPage, limit: songLimit }),
    }),
  ]);


  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <LandingClient
        albumLimit={albumLimit}
        albumPage={albumPage}
        songLimit={songLimit}
        songPage={songPage}
      />
    </HydrationBoundary>
  );
}