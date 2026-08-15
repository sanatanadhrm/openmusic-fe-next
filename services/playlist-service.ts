import { api } from "@/lib/api";
import { GetPlaylists, GetSongInPlaylist } from "@/types/playlist";
import { IQueryParams } from "@/types/query-params";

export const getPlaylists = async (): Promise<GetPlaylists> => {
    const res = await api.get('/playlists');

    return res.data?.data?.playlists || res.data || [];
}


export const getSongInPlaylist = async (playlistId: string, params?: IQueryParams): Promise<GetSongInPlaylist> => {
    const res = await api.get(`/playlists/${playlistId}/songs`, { params });
    return res.data;
}