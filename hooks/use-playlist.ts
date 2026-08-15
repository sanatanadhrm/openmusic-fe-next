import { useState } from "react";
import { GetPlaylists } from "@/types/playlist";

export const usePlaylists = (playlists: GetPlaylists) => {
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);



    const activePlaylist = playlists?.find((p) => p.id === selectedPlaylistId);

    return { playlists, activePlaylist, setSelectedPlaylistId, selectedPlaylistId }
}