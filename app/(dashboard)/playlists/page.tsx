import PlaylistsLayout from "@/components/playlist/playlist-layout";
import { getPlaylists } from "@/services/playlist-service";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function PlaylistPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('accessToken')?.value || cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  let playlists = [];
  try {
    playlists = await getPlaylists();
  } catch (error) {
    console.error("Gagal mengambil playlist di server:", error);
    redirect('/login');
  }

  return (
    <PlaylistsLayout playlists={playlists} />
  );
}