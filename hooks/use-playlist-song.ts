import { getSongInPlaylist } from "@/services/playlist-service"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"

export const usePlaylistSong = (playlistId: string) => {
    const [page, setPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(5);

    const { data, isLoading } = useQuery({
        queryKey: ["playlist-songs", playlistId, page, limit],
        queryFn: () => getSongInPlaylist(playlistId, { page, limit }),
        enabled: !!playlistId,
    })

    console.log(data)

    const handleDeleteSongInPlaylist = (songId: string) => {

    }

    return {
        songs: data,
        isLoading,
        page,
        setPage,
        limit,
        setLimit,
        handleDeleteSongInPlaylist
    }
}